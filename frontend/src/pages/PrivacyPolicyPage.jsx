import React from "react";
import { Box, Container, Typography, Paper, Divider } from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import VisibilityIcon from "@mui/icons-material/Visibility";
import StorageIcon from "@mui/icons-material/Storage";
import ShareIcon from "@mui/icons-material/Share";
import LockIcon from "@mui/icons-material/Lock";
import EmailIcon from "@mui/icons-material/Email";

const sections = [
  {
    icon: <VisibilityIcon />,
    title: "Information We Collect",
    content: `We collect information you provide directly to us, such as when you create an account, make a purchase, subscribe to our newsletter, or contact us for support. This may include:

    - Name and contact information (email address, phone number, shipping address)
    - Payment information (credit card numbers, billing address)
    - Account credentials (username, password)
    - Purchase history and preferences
    - Communications with our customer service team`,
  },
  {
    icon: <StorageIcon />,
    title: "How We Use Your Information",
    content: `We use the information we collect to:

    - Process and fulfill your orders
    - Send you order confirmations and updates
    - Respond to your comments, questions, and requests
    - Personalize your shopping experience
    - Send promotional communications (with your consent)
    - Detect and prevent fraud
    - Improve our website and services`,
  },
  {
    icon: <ShareIcon />,
    title: "Information Sharing",
    content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except:

    - To trusted service providers who assist us in operating our website and conducting business
    - When required by law or to protect our rights
    - In connection with a merger, acquisition, or sale of assets
    - With your explicit consent`,
  },
  {
    icon: <LockIcon />,
    title: "Data Security",
    content: `We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:

    - SSL encryption for all data transmission
    - Secure servers and firewalls
    - Regular security audits
    - Limited access to personal information by employees`,
  },
  {
    icon: <SecurityIcon />,
    title: "Your Rights",
    content: `You have the right to:

    - Access your personal information
    - Correct inaccurate data
    - Request deletion of your data
    - Opt-out of marketing communications
    - Export your data
    - Withdraw consent at any time`,
  },
  {
    icon: <EmailIcon />,
    title: "Contact Us",
    content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:

    Email: hello@exclusive.com
    Address: 456 Commerce Street, New York, NY 10001, USA
    Phone: +1 (555) 123-4567`,
  },
];

const PrivacyPolicyPage = () => {
  return (
    <Box sx={{ bgcolor: "#faf9f5", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h3"
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              color: "#1a1a1a",
              mb: 2,
            }}
          >
            Privacy Policy
          </Typography>
          <Typography
            sx={{
              color: "#666",
              fontSize: "1.1rem",
              maxWidth: 600,
              mx: "auto",
            }}
          >
            Your privacy is important to us. This policy explains how we
            collect, use, and protect your personal information.
          </Typography>
          <Typography
            sx={{
              color: "#999",
              fontSize: "0.875rem",
              mt: 2,
            }}
          >
            Last updated: December 2024
          </Typography>
        </Box>

        {/* Sections */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {sections.map((section, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                p: 4,
                borderRadius: "16px",
                bgcolor: "#fff",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "12px",
                    bgcolor: "rgba(219, 68, 68, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#DB4444",
                  }}
                >
                  {section.icon}
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    color: "#1a1a1a",
                  }}
                >
                  {section.title}
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Typography
                sx={{
                  color: "#555",
                  lineHeight: 1.8,
                  whiteSpace: "pre-line",
                }}
              >
                {section.content}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default PrivacyPolicyPage;
