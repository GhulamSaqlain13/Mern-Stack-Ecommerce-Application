import { useSelector } from "react-redux";
import { Box, Typography, Avatar, Grid, CircularProgress, Chip } from "@mui/material";

// Icon Components
const EmailIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const CalendarIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </svg>
);

const ShieldIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l8 4v5c0 5.5-3.5 10-8 11-4.5-1-8-5.5-8-11V7z" />
  </svg>
);

const VerifiedIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const Profile = () => {
  const { user, loading, isAuthenticated } = useSelector((state) => state.user);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "60vh",
        }}
      >
        <CircularProgress sx={{ color: "#C8312F" }} />
      </Box>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          border: "1px solid #EEECEA",
          borderRadius: "24px",
          p: { xs: "24px", md: "32px" },
          textAlign: "center",
          py: 8,
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "20px",
            fontWeight: 600,
          }}
        >
          Please log in to view your profile.
        </Typography>
      </Box>
    );
  }

  // Format join date
  const joinDate = new Date(user?.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Calculate account age
  const accountAge = () => {
    const created = new Date(user?.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now - created);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays < 30) return `${diffDays} days`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months`;
    return `${Math.floor(diffDays / 365)} years`;
  };

  // Info card component for reusability
  const InfoCard = ({ icon, label, value, color = "#C8312F" }) => (
    <Box
      sx={{
        bgcolor: "#FFFFFF",
        border: "1px solid #EEECEA",
        borderRadius: "20px",
        p: { xs: "20px", md: "24px" },
        display: "flex",
        alignItems: "center",
        gap: "16px",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 24px -8px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Box
        sx={{
          width: 52,
          height: 52,
          borderRadius: "16px",
          bgcolor: `${color}15`,
          color: color,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#A8A29E",
            textTransform: "uppercase",
            mb: 0.5,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "15px", md: "16px" },
            fontWeight: 500,
            color: "#0F0F10",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ maxWidth: "900px", mx: "auto" }}>
      {/* Profile Hero Card */}
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          border: "1px solid #EEECEA",
          borderRadius: "28px",
          overflow: "hidden",
          mb: 3,
        }}
      >
        {/* Gradient Banner */}
        <Box
          sx={{
            height: { xs: "120px", md: "160px" },
            background: "linear-gradient(135deg, #C8312F 0%, #E85550 50%, #FF7B76 100%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <Box
            sx={{
              position: "absolute",
              top: "-30%",
              right: "5%",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.1)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: "-50%",
              left: "10%",
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
            }}
          />
        </Box>

        {/* Profile Content */}
        <Box
          sx={{
            px: { xs: 3, md: 5 },
            pb: { xs: 3, md: 4 },
            mt: { xs: "-50px", md: "-60px" },
            position: "relative",
          }}
        >
          {/* Avatar */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "center", sm: "flex-end" },
              gap: { xs: 2, sm: 3 },
            }}
          >
            <Box
              sx={{
                position: "relative",
              }}
            >
              <Avatar
                src={user.avatar?.url || ""}
                sx={{
                  width: { xs: 100, md: 120 },
                  height: { xs: 100, md: 120 },
                  bgcolor: "#0F0F10",
                  fontSize: { xs: "40px", md: "48px" },
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: "4px solid #FFFFFF",
                  boxShadow: "0 8px 32px -8px rgba(0,0,0,0.3)",
                }}
              >
                {user?.name?.charAt(0).toUpperCase()}
              </Avatar>
              {/* Online indicator */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 8,
                  right: 8,
                  width: 20,
                  height: 20,
                  bgcolor: "#22C55E",
                  borderRadius: "50%",
                  border: "3px solid #FFFFFF",
                }}
              />
            </Box>

            {/* Name and role */}
            <Box
              sx={{
                textAlign: { xs: "center", sm: "left" },
                pb: 1,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: { xs: "24px", md: "32px" },
                  fontWeight: 700,
                  color: "#0F0F10",
                  letterSpacing: "-0.02em",
                  mb: 0.5,
                }}
              >
                {user?.name}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  justifyContent: { xs: "center", sm: "flex-start" },
                  flexWrap: "wrap",
                }}
              >
                <Chip
                  label={user?.isAdmin ? "Administrator" : "Customer"}
                  sx={{
                    bgcolor: user?.isAdmin ? "#C8312F" : "#0F0F10",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    fontSize: "12px",
                    height: "28px",
                    borderRadius: "8px",
                  }}
                />
                <Chip
                  icon={
                    <Box sx={{ color: "#15803D", display: "flex", ml: 0.5 }}>
                      <VerifiedIcon />
                    </Box>
                  }
                  label="Active"
                  sx={{
                    bgcolor: "#E3F7EA",
                    color: "#15803D",
                    fontWeight: 600,
                    fontSize: "12px",
                    height: "28px",
                    borderRadius: "8px",
                    "& .MuiChip-icon": {
                      marginLeft: "4px",
                    },
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Info Cards Grid */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <InfoCard
            icon={<EmailIcon />}
            label="Email Address"
            value={user?.email}
            color="#C8312F"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InfoCard
            icon={<CalendarIcon />}
            label="Member Since"
            value={joinDate}
            color="#2563EB"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InfoCard
            icon={<ShieldIcon />}
            label="Account Role"
            value={user?.isAdmin ? "Store Administrator" : "Registered Customer"}
            color="#15803D"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <InfoCard
            icon={
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            }
            label="Account Age"
            value={`Active for ${accountAge()}`}
            color="#9333EA"
          />
        </Grid>
      </Grid>

      {/* Account ID Footer */}
      <Box
        sx={{
          mt: 3,
          p: 2,
          bgcolor: "#F9F9F8",
          borderRadius: "12px",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            color: "#A8A29E",
            fontFamily: "monospace",
          }}
        >
          Account ID: {user?._id}
        </Typography>
      </Box>
    </Box>
  );
};

export default Profile;
