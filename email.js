import nodemailer from 'nodemailer';

  

// Create transporter using Gmail SMTP
const createTransporter = () => {
  
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  // Debug output
  //console.log('GMAIL_USER:', user);
  //console.log('GMAIL_APP_PASSWORD:', pass);

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
};

// Email templates
const createContactEmailTemplate = (formData) => {
  return {
    subject: `New Contact Form Submission - ${formData.service || 'General Inquiry'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
        <div style="background: linear-gradient(135deg, #2563eb, #ea580c); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="margin: 0; font-size: 24px;">New Contact Form Submission</h2>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">Summer Planet Holidays</p>
        </div>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #1e40af; margin-top: 0;">Contact Information</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 120px;">Name:</td>
              <td style="padding: 8px 0; color: #6b7280;">${formData.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #374151;">Email:</td>
              <td style="padding: 8px 0; color: #6b7280;">${formData.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #374151;">Phone:</td>
              <td style="padding: 8px 0; color: #6b7280;">${formData.phone}</td>
            </tr>
            ${formData.service ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #374151;">Service:</td>
              <td style="padding: 8px 0; color: #6b7280;">${formData.service}</td>
            </tr>
            ` : ''}
            ${formData.groupSize ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #374151;">Group Size:</td>
              <td style="padding: 8px 0; color: #6b7280;">${formData.groupSize}</td>
            </tr>
            ` : ''}
          </table>
        </div>
        
        <div style="background: white; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h3 style="color: #1e40af; margin-top: 0;">Message</h3>
          <p style="color: #374151; line-height: 1.6; margin: 0;">${formData.message.replace(/\n/g, '<br>')}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #fef3c7; border-radius: 8px; border-left: 4px solid #f59e0b;">
          <p style="margin: 0; color: #92400e; font-size: 14px;">
            <strong>Action Required:</strong> Please respond to this inquiry within 24 hours for the best customer experience.
          </p>
        </div>
        
        <div style="margin-top: 20px; text-align: center; color: #6b7280; font-size: 12px;">
          <p>This email was sent from the Summer Planet Holidays contact form.</p>
          <p>Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
        </div>
      </div>
    `
  };
};

const createAutoReplyTemplate = (formData) => {
  return {
    subject: 'Thank you for contacting Summer Planet Holidays!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
        <div style="background: linear-gradient(135deg, #2563eb, #ea580c); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 28px;">Thank You!</h2>
          <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Summer Planet Holidays</p>
        </div>
        
        <div style="padding: 20px 0;">
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">Dear ${formData.name},</p>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            Thank you for reaching out to Summer Planet Holidays! We have received your inquiry and our travel experts will get back to you within <strong>24 hours</strong>.
          </p>
          
          <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9;">
            <h3 style="color: #0c4a6e; margin-top: 0;">Your Inquiry Details:</h3>
            <ul style="color: #374151; margin: 0; padding-left: 20px;">
              <li><strong>Service Interest:</strong> ${formData.service || 'General Inquiry'}</li>
              ${formData.groupSize ? `<li><strong>Group Size:</strong> ${formData.groupSize}</li>` : ''}
              <li><strong>Submitted:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</li>
            </ul>
          </div>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            In the meantime, feel free to explore our services or contact us directly:
          </p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <div style="display: flex; flex-wrap: wrap; gap: 20px;">
              <div style="flex: 1; min-width: 200px;">
                <h4 style="color: #1e40af; margin: 0 0 10px 0;">📞 Call Us</h4>
                <p style="margin: 0; color: #374151;">+91 9781226400</p>
              </div>
              <div style="flex: 1; min-width: 200px;">
                <h4 style="color: #1e40af; margin: 0 0 10px 0;">📧 Email Us</h4>
                <p style="margin: 0; color: #374151;">summerplanetholidayhome@yahoo.com</p>
              </div>
            </div>
            <div style="margin-top: 15px;">
              <h4 style="color: #1e40af; margin: 0 0 10px 0;">🕒 Office Hours</h4>
              <p style="margin: 0; color: #374151;">Monday - Saturday: 9:00 AM - 7:00 PM</p>
            </div>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://wa.me/919781226400" style="background: #25d366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              💬 WhatsApp Us
            </a>
          </div>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            We look forward to helping you create unforgettable memories!
          </p>
          
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            Best regards,<br>
            <strong>The Summer Planet Holidays Team</strong>
          </p>
        </div>
        
        <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; text-align: center; color: #6b7280; font-size: 12px;">
          <p style="margin: 0;">Summer Planet Holidays | SCO 125, Urban Estate, Phase II, Ludhiana - 141002</p>
          <p style="margin: 5px 0 0 0;">Creating unforgettable adventures since 2013</p>
        </div>
      </div>
    `
  };
};

// Send contact form email
// export const sendContactEmail = async (formData) => {
//   try {
//     const transporter = createTransporter();
    
//     // Email to company
//     const companyEmail = createContactEmailTemplate(formData);
//     await transporter.sendMail({
//       from: process.env.GMAIL_USER,
//       to: process.env.CONTACT_EMAIL,
//       subject: companyEmail.subject,
//       html: companyEmail.html
//     });
    
//     // Auto-reply to customer
//     const autoReply = createAutoReplyTemplate(formData);
//     await transporter.sendMail({
//       from: process.env.GMAIL_USER,
//       to: formData.email,
//       subject: autoReply.subject,
//       html: autoReply.html
//     });
    
//     return { success: true, message: 'Emails sent successfully' };
//   } catch (error) {
//     console.error('Email sending error:', error);
//     return { success: false, message: 'Failed to send email', error: error.message };
//   }
// };
import sgMail from "@sendgrid/mail";

export const sendContactEmail = async (formData) => {
  try {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    // Email to company
    const companyEmail = createContactEmailTemplate(formData);

    await sgMail.send({
      to: process.env.CONTACT_EMAIL,
      from: process.env.FROM_EMAIL,  
      subject: companyEmail.subject,
      html: companyEmail.html,
    });

    // Auto-reply to customer
    const autoReply = createAutoReplyTemplate(formData);

    await sgMail.send({
      to: formData.email,
      from: process.env.FROM_EMAIL,
      subject: autoReply.subject,
      html: autoReply.html,
    });

    return { success: true, message: "Emails sent successfully" };
  } catch (error) {
    console.error("SendGrid Error:", error);

    return {
      success: false,
      message: "Failed to send email",
      error: error.message,
    };
  }
};


// Send newsletter subscription email
export const sendNewsletterEmail = async (email) => {
  try {
    const transporter = createTransporter();
    
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.CONTACT_EMAIL,
      subject: 'New Newsletter Subscription',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb;">New Newsletter Subscription</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subscribed:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
        </div>
      `
    });
    
    // Welcome email to subscriber
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'Welcome to Summer Planet Holidays Newsletter!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #2563eb, #ea580c); color: white; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 20px;">
            <h2 style="margin: 0;">Welcome to Our Newsletter!</h2>
            <p style="margin: 10px 0 0 0;">Summer Planet Holidays</p>
          </div>
          <p>Thank you for subscribing to our newsletter! You'll now receive the latest travel tips, destination guides, and exclusive offers.</p>
          <p>Stay tuned for amazing adventures!</p>
        </div>
      `
    });
    
    return { success: true, message: 'Newsletter subscription successful' };
  } catch (error) {
    console.error('Newsletter email error:', error);
    return { success: false, message: 'Failed to subscribe', error: error.message };
  }
};