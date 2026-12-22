import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV === "preview" || process.env.KESIO_PREVIEW === "1") {
    return NextResponse.json({ success: false, message: "Önizleme modunda mesaj gönderilmedi." }, { status: 403 });
  }
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;
    if (![name, email, subject, message].every(value => typeof value === "string" && value.trim()) || name.length > 200 || subject.length > 300 || email.length > 254 || message.length > 20000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || /[\r\n]/.test(subject)) {
      return NextResponse.json({ success: false, message: "Lütfen geçerli alanlar girin." }, { status: 400 });
    }

    // Vercel'deki SMTP ayarlarını kullanarak transporter oluşturuyoruz
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, // Port 465 ise true olmalı, 587 ise false
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Gönderilecek Mailin Şablonu
    const mailOptions = {
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO, // Maillerin düşeceği adres (senin adresin)
      replyTo: email, // Müşteriye "Yanıtla" dediğinde gidecek adres
      subject: `KesioLabs Web Formu: ${subject}`,
      html: `
        <h2 style="color: #4f46e5;">Web Sitesinden Yeni İletişim Mesajı</h2>
        <p><strong>Gönderen:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
        <p><strong>Konu:</strong> ${escapeHtml(subject)}</p>
        <hr />
        <p><strong>Mesaj:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      `,
    };

    // Maili gönder
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: "Mail başarıyla gönderildi." }, { status: 200 });

  } catch (error) {
    console.error("Mail gönderme hatası:", error);
    return NextResponse.json({ success: false, message: "Mail gönderilemedi." }, { status: 500 });
  }
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}
