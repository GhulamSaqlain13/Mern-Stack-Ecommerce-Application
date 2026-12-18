import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  TextField,
  InputAdornment,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PaymentIcon from "@mui/icons-material/Payment";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const faqCategories = [
  {
    icon: <LocalShippingIcon />,
    title: "Shipping & Delivery",
    faqs: [
      {
        question: "How long does shipping take?",
        answer:
          "Standard shipping typically takes 5-7 business days within the continental US. Express shipping (2-3 business days) and overnight shipping options are also available at checkout.",
      },
      {
        question: "Do you offer international shipping?",
        answer:
          "Yes! We ship to over 50 countries worldwide. International shipping times vary by destination, typically ranging from 7-21 business days. Customs duties and taxes may apply.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Once your order ships, you'll receive a confirmation email with a tracking number. You can also track your order by logging into your account and viewing your order history.",
      },
      {
        question: "What if my package is lost or damaged?",
        answer:
          "If your package is lost or arrives damaged, please contact our customer support within 48 hours of delivery. We'll work with the carrier to resolve the issue and ensure you receive your order.",
      },
    ],
  },
  {
    icon: <PaymentIcon />,
    title: "Payment & Pricing",
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are secured with SSL encryption.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Absolutely. We use industry-standard SSL encryption and never store your complete credit card information on our servers. All payments are processed through secure, PCI-compliant payment processors.",
      },
      {
        question: "Do you offer price matching?",
        answer:
          "We strive to offer competitive prices. If you find a lower price on an identical item from an authorized retailer, contact us within 14 days of purchase and we'll review your request.",
      },
      {
        question: "Are there any hidden fees?",
        answer:
          "No hidden fees! The price you see at checkout is what you pay. Shipping costs are calculated and displayed before you complete your purchase.",
      },
    ],
  },
  {
    icon: <AssignmentReturnIcon />,
    title: "Returns & Refunds",
    faqs: [
      {
        question: "What is your return policy?",
        answer:
          "We offer a 30-day return policy for most items. Products must be unused, in original packaging, and accompanied by proof of purchase. Some exclusions apply for hygiene and personalized items.",
      },
      {
        question: "How do I initiate a return?",
        answer:
          "Log into your account, go to your order history, and select 'Return Item' next to the product you wish to return. You'll receive a prepaid return label via email within 24 hours.",
      },
      {
        question: "When will I receive my refund?",
        answer:
          "Once we receive and inspect your return, refunds are processed within 3-5 business days. The refund will be credited to your original payment method. Please allow an additional 5-10 business days for the refund to appear on your statement.",
      },
      {
        question: "Can I exchange an item?",
        answer:
          "Yes! For exchanges, please initiate a return for the original item and place a new order for the desired item. This ensures the fastest processing time.",
      },
    ],
  },
  {
    icon: <AccountCircleIcon />,
    title: "Account & Orders",
    faqs: [
      {
        question: "How do I create an account?",
        answer:
          "Click 'Register' in the top right corner of our website. You'll need to provide your email address and create a password. You can also sign up during checkout.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "Orders can be modified or cancelled within 1 hour of placement. After that, please contact customer support immediately. Once an order has shipped, it cannot be cancelled.",
      },
      {
        question: "How do I reset my password?",
        answer:
          "Click 'Login', then 'Forgot Password'. Enter your email address and we'll send you a password reset link. The link expires after 24 hours for security purposes.",
      },
      {
        question: "Can I save items for later?",
        answer:
          "Yes! Add items to your Wishlist by clicking the heart icon on any product. Your Wishlist is saved to your account and accessible from any device.",
      },
    ],
  },
  {
    icon: <SupportAgentIcon />,
    title: "Customer Support",
    faqs: [
      {
        question: "How can I contact customer support?",
        answer:
          "You can reach us via email at hello@exclusive.com, by phone at +1 (555) 123-4567 (Mon-Fri, 9 AM - 6 PM EST), or through our live chat feature available on the website.",
      },
      {
        question: "What are your customer service hours?",
        answer:
          "Our customer service team is available Monday through Friday, 9 AM to 6 PM EST. Live chat and email support are available 24/7, with responses within 24 hours.",
      },
      {
        question: "Do you have a physical store?",
        answer:
          "Currently, Exclusive operates exclusively online. This allows us to offer competitive prices and serve customers worldwide. Visit our Contact page for our corporate office address.",
      },
    ],
  },
];

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((category) => category.faqs.length > 0);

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
            Frequently Asked Questions
          </Typography>
          <Typography
            sx={{
              color: "#666",
              fontSize: "1.1rem",
              maxWidth: 600,
              mx: "auto",
              mb: 4,
            }}
          >
            Find answers to common questions about our products, shipping,
            returns, and more.
          </Typography>

          {/* Search */}
          <TextField
            placeholder="Search for answers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              maxWidth: 500,
              width: "100%",
              "& .MuiOutlinedInput-root": {
                bgcolor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                "& fieldset": {
                  borderColor: "transparent",
                },
                "&:hover fieldset": {
                  borderColor: "#DB4444",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#DB4444",
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#999" }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* FAQ Categories */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {filteredCategories.map((category, catIndex) => (
            <Box key={catIndex}>
              {/* Category Header */}
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "10px",
                    bgcolor: "rgba(219, 68, 68, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#DB4444",
                  }}
                >
                  {category.icon}
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    color: "#1a1a1a",
                  }}
                >
                  {category.title}
                </Typography>
              </Box>

              {/* FAQs */}
              {category.faqs.map((faq, faqIndex) => {
                const panelId = `${catIndex}-${faqIndex}`;
                return (
                  <Accordion
                    key={faqIndex}
                    expanded={expanded === panelId}
                    onChange={handleChange(panelId)}
                    elevation={0}
                    sx={{
                      bgcolor: "#fff",
                      borderRadius: "12px !important",
                      mb: 1.5,
                      boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                      "&:before": { display: "none" },
                      "&.Mui-expanded": {
                        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                      },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <ExpandMoreIcon
                          sx={{
                            color: expanded === panelId ? "#DB4444" : "#666",
                          }}
                        />
                      }
                      sx={{
                        px: 3,
                        "& .MuiAccordionSummary-content": {
                          my: 2,
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 500,
                          color: expanded === panelId ? "#DB4444" : "#1a1a1a",
                          transition: "color 0.2s ease",
                        }}
                      >
                        {faq.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                      <Typography
                        sx={{
                          color: "#555",
                          lineHeight: 1.8,
                        }}
                      >
                        {faq.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </Box>
          ))}
        </Box>

        {/* Still Need Help */}
        <Paper
          elevation={0}
          sx={{
            p: 5,
            mt: 6,
            borderRadius: "20px",
            bgcolor: "#1a1a1a",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <SupportAgentIcon sx={{ fontSize: 48, color: "#DB4444", mb: 2 }} />
          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              mb: 2,
            }}
          >
            Still Have Questions?
          </Typography>
          <Typography
            sx={{ color: "rgba(255,255,255,0.7)", mb: 3, maxWidth: 500, mx: "auto" }}
          >
            Our customer support team is here to help. Reach out to us and we'll
            get back to you as soon as possible.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap" }}>
            <Box>
              <Typography sx={{ color: "#DB4444", fontWeight: 500 }}>Email</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                hello@exclusive.com
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ color: "#DB4444", fontWeight: 500 }}>Phone</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                +1 (555) 123-4567
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ color: "#DB4444", fontWeight: 500 }}>Hours</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                Mon-Fri, 9AM-6PM EST
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default FAQPage;
