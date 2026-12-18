import React from "react";
import { Box, Container, Typography, Paper, Divider } from "@mui/material";
import GavelIcon from "@mui/icons-material/Gavel";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CopyrightIcon from "@mui/icons-material/Copyright";
import BlockIcon from "@mui/icons-material/Block";
import BalanceIcon from "@mui/icons-material/Balance";

const sections = [
  {
    icon: <GavelIcon />,
    title: "Acceptance of Terms",
    content: `By accessing and using the Exclusive website, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our services.

These terms apply to all visitors, users, and others who access or use our service. We reserve the right to update or modify these terms at any time without prior notice.`,
  },
  {
    icon: <AccountCircleIcon />,
    title: "Account Registration",
    content: `To access certain features of our website, you may be required to register for an account. When registering, you agree to:

- Provide accurate, current, and complete information
- Maintain and promptly update your account information
- Maintain the security of your password
- Accept responsibility for all activities under your account
- Notify us immediately of any unauthorized use of your account

We reserve the right to suspend or terminate accounts that violate these terms.`,
  },
  {
    icon: <ShoppingCartIcon />,
    title: "Orders and Payments",
    content: `When placing an order through our website:

- All prices are displayed in USD unless otherwise stated
- We reserve the right to refuse or cancel any order
- Payment must be received before order processing
- You agree to provide current, complete, and accurate billing information
- Shipping times are estimates and not guaranteed

We use secure payment processing and do not store your complete payment information on our servers.`,
  },
  {
    icon: <CopyrightIcon />,
    title: "Intellectual Property",
    content: `All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of Exclusive or its content suppliers and is protected by copyright laws.

You may not:
- Reproduce, distribute, or modify any content without written permission
- Use any content for commercial purposes without authorization
- Remove any copyright or proprietary notices from materials
- Transfer content to another person or "mirror" materials on any other server`,
  },
  {
    icon: <BlockIcon />,
    title: "Prohibited Activities",
    content: `You agree not to engage in any of the following activities:

- Violating any applicable laws or regulations
- Impersonating any person or entity
- Interfering with or disrupting the website or servers
- Attempting to gain unauthorized access to any portion of the website
- Using automated systems to access the website without permission
- Transmitting any viruses, worms, or malicious code
- Harvesting or collecting user information without consent
- Engaging in any conduct that restricts or inhibits anyone's use of the website`,
  },
  {
    icon: <BalanceIcon />,
    title: "Limitation of Liability",
    content: `To the fullest extent permitted by law, Exclusive shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:

- Your use or inability to use the website
- Any unauthorized access to or use of our servers
- Any interruption or cessation of transmission to or from the website
- Any bugs, viruses, or other harmful code transmitted through the website
- Any errors or omissions in any content

Our total liability shall not exceed the amount paid by you for the specific product or service in question.`,
  },
];

const TermsOfUsePage = () => {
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
            Terms of Use
          </Typography>
          <Typography
            sx={{
              color: "#666",
              fontSize: "1.1rem",
              maxWidth: 600,
              mx: "auto",
            }}
          >
            Please read these terms carefully before using our website and
            services.
          </Typography>
          <Typography
            sx={{
              color: "#999",
              fontSize: "0.875rem",
              mt: 2,
            }}
          >
            Effective Date: December 2024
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

        {/* Contact Section */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mt: 3,
            borderRadius: "16px",
            bgcolor: "#1a1a1a",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              mb: 2,
            }}
          >
            Questions About These Terms?
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}>
            Contact us at: hello@exclusive.com
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>
            456 Commerce Street, New York, NY 10001, USA
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default TermsOfUsePage;
