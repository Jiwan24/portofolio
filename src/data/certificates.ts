export interface Certificate {
  title: string;
  issuer: string;
  instructor: string;
  issued: string;
  length: string;
  credentialId: string;
  credentialUrl: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
}

export const certificates: Certificate[] = [
  {
    title: "Ultimate ASP.NET Core Web API Development Guide",
    issuer: "Udemy",
    instructor: "Trevoir Williams",
    issued: "Dec 28, 2026",
    length: "19.5 hours",
    credentialId: "UC-5fa71ed6-3ee8-4bf0-96df-5509b5f895fd",
    credentialUrl: "https://ude.my/UC-5fa71ed6-3ee8-4bf0-96df-5509b5f895fd",
    image: "/certificate/UC-5fa71ed6-3ee8-4bf0-96df-5509b5f895fd.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
  },
];
