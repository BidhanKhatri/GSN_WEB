import React from 'react';
import nodemailer from 'nodemailer';
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  render,
} from '@react-email/components';

const h = React.createElement;

// Shared email styles (inline for maximum email client compatibility)
const styles = {
  body: {
    backgroundColor: '#f8fafc',
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    margin: '0',
    padding: '24px 12px',
  },
  container: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    margin: '0 auto',
    maxWidth: '580px',
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#0d1b3e',
    padding: '24px 28px',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: '20px',
    fontWeight: '700',
    margin: '0',
  },
  headerSub: {
    color: '#cbd5e1',
    fontSize: '12px',
    margin: '4px 0 0 0',
  },
  content: {
    padding: '28px',
  },
  heading: {
    color: '#0d1b3e',
    fontSize: '20px',
    fontWeight: '700',
    margin: '0 0 12px 0',
  },
  paragraph: {
    color: '#334155',
    fontSize: '14px',
    lineHeight: '22px',
    margin: '0 0 14px 0',
  },
  card: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '16px 20px',
    margin: '16px 0',
  },
  row: {
    color: '#0f172a',
    fontSize: '14px',
    lineHeight: '22px',
    margin: '4px 0',
  },
  hr: {
    borderColor: '#e2e8f0',
    margin: '20px 0',
  },
  footer: {
    color: '#64748b',
    fontSize: '12px',
    lineHeight: '18px',
    margin: '0',
  },
};

function formatDateReadable(dateValue) {
  return new Date(dateValue).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * React Email template sent to the student confirming their booking
 */
function StudentConfirmationEmail({ appointment }) {
  const formattedDate = formatDateReadable(appointment.preferredDate);

  return h(
    Html,
    null,
    h(Head, null),
    h(
      Preview,
      null,
      `Counseling Appointment Confirmed for ${formattedDate} (${appointment.timeSlot})`
    ),
    h(
      Body,
      { style: styles.body },
      h(
        Container,
        { style: styles.container },
        h(
          Section,
          { style: styles.header },
          h(Heading, { style: styles.headerTitle }, 'Global Study Network Pvt. Ltd.'),
          h(Text, { style: styles.headerSub }, 'Putalisadak-28, Adwait Marg, Kathmandu, Nepal')
        ),
        h(
          Section,
          { style: styles.content },
          h(Heading, { style: styles.heading }, `Hello ${appointment.studentName},`),
          h(
            Text,
            { style: styles.paragraph },
            'Thank you for scheduling a free counseling session with Global Study Network Pvt. Ltd. We have received your booking with the details below:'
          ),
          h(
            Section,
            { style: styles.card },
            h(Text, { style: styles.row }, `Date: ${formattedDate}`),
            h(Text, { style: styles.row }, `Time Slot: ${appointment.timeSlot}`),
            h(Text, { style: styles.row }, `Program Interest: ${appointment.programInterest}`),
            h(Text, { style: styles.row }, `Target Intake: ${appointment.intakeTarget}`),
            h(Text, { style: styles.row }, `Status: ${appointment.status.toUpperCase()}`)
          ),
          h(
            Text,
            { style: styles.paragraph },
            'Please bring copies of your latest academic transcripts (+2 / Bachelor) if you would like an immediate eligibility and COE documentation assessment.'
          ),
          h(Hr, { style: styles.hr }),
          h(
            Text,
            { style: styles.footer },
            'Global Study Network Pvt. Ltd. | Putalisadak-28, Adwait Marg, Kathmandu, Nepal'
          )
        )
      )
    )
  );
}

/**
 * React Email template sent to the consultancy inbox when a student books
 */
function ConsultancyNotificationEmail({ appointment }) {
  const formattedDate = formatDateReadable(appointment.preferredDate);

  return h(
    Html,
    null,
    h(Head, null),
    h(
      Preview,
      null,
      `New Counseling Booking: ${appointment.studentName} (${appointment.intakeTarget})`
    ),
    h(
      Body,
      { style: styles.body },
      h(
        Container,
        { style: styles.container },
        h(
          Section,
          { style: styles.header },
          h(Heading, { style: styles.headerTitle }, 'New Counseling Appointment'),
          h(Text, { style: styles.headerSub }, 'Global Study Network Booking Alert')
        ),
        h(
          Section,
          { style: styles.content },
          h(Heading, { style: styles.heading }, appointment.studentName),
          h(
            Section,
            { style: styles.card },
            h(Text, { style: styles.row }, `Email: ${appointment.email}`),
            h(Text, { style: styles.row }, `Phone: ${appointment.phone}`),
            h(Text, { style: styles.row }, `Preferred Date: ${formattedDate}`),
            h(Text, { style: styles.row }, `Time Slot: ${appointment.timeSlot}`),
            h(Text, { style: styles.row }, `Program: ${appointment.programInterest}`),
            h(Text, { style: styles.row }, `Target Intake: ${appointment.intakeTarget}`),
            h(
              Text,
              { style: styles.row },
              `Notes: ${appointment.notes || 'No additional notes provided.'}`
            )
          ),
          h(Hr, { style: styles.hr }),
          h(
            Text,
            { style: styles.footer },
            'Reply directly to the student email or call to confirm their counseling slot.'
          )
        )
      )
    )
  );
}

function isSmtpConfigured() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  if (SMTP_USER === 'your_smtp_username' || SMTP_PASS === 'your_smtp_app_password') {
    return false;
  }
  return true;
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/**
 * Renders and sends both student confirmation & consultancy notification emails.
 * Falls back gracefully when SMTP env vars are not configured.
 */
export async function sendAppointmentEmails(appointment) {
  if (!isSmtpConfigured()) {
    console.warn(
      `[Mailer] SMTP not configured — skipping email delivery for ${appointment.studentName} (${appointment.email}).`
    );
    return {
      sent: false,
      skipped: true,
      reason: 'SMTP credentials not configured',
    };
  }

  const transporter = createTransporter();
  const fromAddress =
    process.env.SMTP_FROM ||
    `"Global Study Network" <${process.env.SMTP_USER}>`;
  const consultancyInbox =
    process.env.CONSULTANCY_EMAIL || process.env.SMTP_USER;

  const [studentHtml, consultancyHtml] = await Promise.all([
    render(h(StudentConfirmationEmail, { appointment })),
    render(h(ConsultancyNotificationEmail, { appointment })),
  ]);

  const results = await Promise.allSettled([
    transporter.sendMail({
      from: fromAddress,
      to: appointment.email,
      subject: `Appointment Received — Global Study Network (${appointment.intakeTarget})`,
      html: studentHtml,
    }),
    transporter.sendMail({
      from: fromAddress,
      to: consultancyInbox,
      replyTo: appointment.email,
      subject: `New Counseling Booking: ${appointment.studentName} (${appointment.timeSlot})`,
      html: consultancyHtml,
    }),
  ]);

  const failed = results.filter((item) => item.status === 'rejected');
  if (failed.length > 0) {
    failed.forEach((item) =>
      console.error('[Mailer] Email delivery error:', item.reason?.message || item.reason)
    );
  }

  return {
    sent: failed.length < results.length,
    skipped: false,
    failedCount: failed.length,
  };
}
