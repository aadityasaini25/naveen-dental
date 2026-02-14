import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Naveen Dental Clinic | Best Implantologist in Model Town, Delhi | Dr. Naveen Chauhan",
  description: "Dr. Naveen Chauhan - Implantology Specialist with 18 years experience. 10,000+ successful implants. Absolutely painless procedures. Located at Q-7, Princess Road, Model Town 1st, New Delhi.",
  keywords: "Dr. Naveen Chauhan, Implantologist, Naveen Dental Clinic, Dental Clinic Model Town, Delhi Dentist, Dental Implants, Painless Implants, Model Town Dental Clinic",
  authors: [{ name: "Dr. Naveen Chauhan" }],
  creator: "Naveen Dental Clinic",
  publisher: "Naveen Dental Clinic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://naveendentalclinic.com/'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Naveen Dental Clinic | Expert Implant Care in Model Town, Delhi",
    description: "Dr. Naveen Chauhan - 18 Years Experience, 10,000+ Implants. Q-7, Princess Road, Model Town 1st, New Delhi.",
    url: 'https://naveendentalclinic.com/',
    siteName: "Naveen Dental Clinic",
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: "Naveen Dental Clinic",
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Naveen Dental Clinic",
    description: "Expert Implant Care in Model Town, New Delhi - Dr. Naveen Chauhan",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${poppins.variable} font-poppins antialiased`}>
        {children}
      </body>
    </html>
  );
}
