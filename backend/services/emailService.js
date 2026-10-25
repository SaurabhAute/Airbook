const nodemailer = require('nodemailer');

const createTransporter = async () => {
  // Check if SMTP environment variables exist
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Create ethereal test account for dev
  try {
    const testAccount = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
  } catch (err) {
    // Console fallback
    return null;
  }
};

const generateTicketHTML = ({ user, flight, booking }) => {
  const originCity = flight.originCity || flight.origin;
  const destCity = flight.destinationCity || flight.destination;
  const originAirport = flight.originAirport || flight.origin;
  const destAirport = flight.destinationAirport || flight.destination;
  const dateStr = new Date(flight.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const passengerRows = booking.passengers.map((p, idx) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${idx + 1}</td>
      <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${p.firstName} ${p.lastName}</td>
      <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${p.passportNumber || 'N/A'}</td>
      <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">Confirmed</td>
    </tr>
  `).join('');

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>AirBook - Flight Booking Confirmation</title>
  </head>
  <body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #e2e8f0;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #1e3a8a, #0284c7); padding: 25px 30px; color: #ffffff;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 700;">✈️ AirBook Airlines</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Official Flight Booking Confirmation & E-Ticket</p>
      </div>

      <!-- Booking Ref Banner -->
      <div style="background-color: #f1f5f9; padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0;">
        <div>
          <span style="font-size: 12px; color: #64748b; text-transform: uppercase;">Booking Reference (PNR)</span>
          <div style="font-size: 20px; font-weight: 800; color: #0284c7; letter-spacing: 2px;">${booking.bookingReference}</div>
        </div>
        <div style="text-align: right;">
          <span style="font-size: 12px; color: #64748b;">Status</span>
          <div style="font-size: 14px; font-weight: 700; color: #16a34a;">CONFIRMED & PAID</div>
        </div>
      </div>

      <!-- Content Container -->
      <div style="padding: 30px;">
        <p style="font-size: 16px; color: #1e293b; margin-top: 0;">Dear <strong>${user.name}</strong>,</p>
        <p style="font-size: 14px; color: #475569; line-height: 1.5;">Thank you for booking with AirBook! Your flight ticket has been issued successfully. Please keep this email as your official E-Ticket for travel.</p>

        <!-- Flight Schedule Card -->
        <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 20px; margin: 20px 0;">
          <div style="font-size: 16px; font-weight: 700; color: #1e3a8a; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
            ${flight.airline} • Flight ${flight.flightNumber}
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            <tr>
              <td style="width: 45%; vertical-align: top;">
                <div style="font-size: 22px; font-weight: 800; color: #0f172a;">${flight.departureTime}</div>
                <div style="font-size: 16px; font-weight: 700; color: #0284c7;">${originCity} (${flight.origin})</div>
                <div style="font-size: 12px; color: #64748b;">${originAirport}</div>
              </td>
              <td style="width: 10%; text-align: center; vertical-align: middle; font-size: 20px; color: #0284c7;">
                ➔
              </td>
              <td style="width: 45%; vertical-align: top; text-align: right;">
                <div style="font-size: 22px; font-weight: 800; color: #0f172a;">${flight.arrivalTime}</div>
                <div style="font-size: 16px; font-weight: 700; color: #0284c7;">${destCity} (${flight.destination})</div>
                <div style="font-size: 12px; color: #64748b;">${destAirport}</div>
              </td>
            </tr>
          </table>

          <div style="font-size: 13px; color: #475569; background: #ffffff; padding: 10px; border-radius: 6px; border: 1px solid #e2e8f0; display: flex; justify-content: space-between;">
            <span>📅 <strong>Date:</strong> ${dateStr}</span>
            <span>⏱️ <strong>Duration:</strong> ${flight.flightDuration || 'Direct'}</span>
            <span>📍 <strong>Terminal/Gate:</strong> ${flight.terminalGate || 'Terminal 1'}</span>
          </div>
        </div>

        <!-- Passenger Details Table -->
        <h3 style="font-size: 16px; color: #1e3a8a; margin-top: 25px; margin-bottom: 10px;">Passenger Information</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; text-align: left; color: #334155;">
          <thead>
            <tr style="background-color: #f1f5f9; color: #475569;">
              <th style="padding: 8px 10px; border-bottom: 2px solid #cbd5e1;">#</th>
              <th style="padding: 8px 10px; border-bottom: 2px solid #cbd5e1;">Passenger Name</th>
              <th style="padding: 8px 10px; border-bottom: 2px solid #cbd5e1;">Passport No.</th>
              <th style="padding: 8px 10px; border-bottom: 2px solid #cbd5e1;">Seat Status</th>
            </tr>
          </thead>
          <tbody>
            ${passengerRows}
          </tbody>
        </table>

        <!-- Payment Receipt Summary -->
        <h3 style="font-size: 16px; color: #1e3a8a; margin-top: 25px; margin-bottom: 10px;">Payment Receipt</h3>
        <div style="background-color: #f8fafc; border-radius: 8px; padding: 15px; border: 1px solid #e2e8f0; font-size: 14px; color: #334155;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span>Payment Method:</span>
            <strong>${booking.paymentMethod || 'Visa / Mastercard'}</strong>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span>Transaction ID:</span>
            <span style="font-family: monospace; font-size: 13px;">${booking.transactionId || 'TXN-' + Math.random().toString(36).substring(2, 9).toUpperCase()}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 16px; font-weight: 700; color: #1e3a8a; border-top: 1px solid #cbd5e1; padding-top: 10px; margin-top: 10px;">
            <span>Total Paid:</span>
            <span>$${booking.totalAmount}</span>
          </div>
        </div>

        <p style="font-size: 13px; color: #94a3b8; text-align: center; margin-top: 30px;">
          Have a wonderful trip! Need help? Contact AirBook support at support@airbook.com
        </p>
      </div>

      <!-- Footer -->
      <div style="background-color: #0f172a; color: #94a3b8; text-align: center; padding: 15px; font-size: 12px;">
        © 2026 AirBook Airlines Inc. All rights reserved.
      </div>
    </div>
  </body>
  </html>
  `;
};

const sendBookingEmail = async (user, flight, booking) => {
  const htmlContent = generateTicketHTML({ user, flight, booking });

  try {
    const transporter = await createTransporter();
    
    if (transporter) {
      const mailOptions = {
        from: '"AirBook Airlines" <no-reply@airbook.com>',
        to: user.email,
        subject: `✈️ Booking Confirmed: ${flight.origin} to ${flight.destination} (PNR: ${booking.bookingReference})`,
        html: htmlContent
      };

      const info = await transporter.sendMail(mailOptions);
      console.log('Booking email sent successfully:', info.messageId || 'Delivered');
      if (nodemailer.getTestMessageUrl(info)) {
        console.log('Ethereal Email Preview URL:', nodemailer.getTestMessageUrl(info));
      }
    }
  } catch (err) {
    console.error('Email sending error (logged silently):', err.message);
  }

  return htmlContent; // Return HTML so frontend can also render e-ticket preview modal!
};

module.exports = {
  sendBookingEmail,
  generateTicketHTML
};
