import React from "react";
import { Box, Skeleton } from "@mui/material";

const cardStyles = {
  bgcolor: "#FFFFFF",
  border: "1px solid #EEECEA",
  borderRadius: "24px",
  p: { xs: "20px 24px", md: "28px 32px" },
  boxSizing: "border-box",
};

const DashboardHomeSkeleton = () => {
  return (
    <>
      {/* Page Header */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "16px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <Skeleton variant="text" width={180} height={45} animation="wave" />
          <Skeleton variant="text" width={300} height={24} animation="wave" />
        </Box>
        <Box sx={{ display: { xs: "none", sm: "flex" }, gap: "10px" }}>
          <Skeleton variant="rounded" width={120} height={44} sx={{ borderRadius: "999px" }} animation="wave" />
          <Skeleton variant="rounded" width={100} height={44} sx={{ borderRadius: "999px" }} animation="wave" />
        </Box>
      </Box>

      {/* Row 1: Total Sales + Payment Status */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {/* Total Sales Card */}
        <Box
          sx={{
            ...cardStyles,
            flex: "2 1 560px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Skeleton variant="text" width={120} height={32} animation="wave" />
            <Skeleton variant="text" width={60} height={20} animation="wave" />
          </Box>

          {/* Stat Cards Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "18px",
            }}
          >
            {[1, 2, 3].map((i) => (
              <Skeleton
                key={i}
                variant="rounded"
                height={140}
                sx={{ borderRadius: "20px" }}
                animation="wave"
              />
            ))}
          </Box>
        </Box>

        {/* Payment Status Card */}
        <Box
          sx={{
            ...cardStyles,
            flex: "1 1 300px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Skeleton variant="text" width={140} height={32} animation="wave" />
            <Skeleton variant="rounded" width={36} height={36} sx={{ borderRadius: "10px" }} animation="wave" />
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", py: 3 }}>
            <Skeleton variant="circular" width={120} height={120} animation="wave" />
          </Box>
        </Box>
      </Box>

      {/* Row 2: Monthly Sales + Order Status */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {/* Monthly Sales Chart */}
        <Box
          sx={{
            ...cardStyles,
            flex: "3 1 520px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box>
              <Skeleton variant="text" width={140} height={32} animation="wave" />
              <Skeleton variant="text" width={180} height={20} animation="wave" />
            </Box>
            <Skeleton variant="text" width={80} height={20} animation="wave" />
          </Box>
          <Skeleton
            variant="rounded"
            height={250}
            sx={{ borderRadius: "12px" }}
            animation="wave"
          />
        </Box>

        {/* Order Status Card */}
        <Box
          sx={{
            ...cardStyles,
            flex: "2 1 340px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Skeleton variant="text" width={120} height={32} animation="wave" />
            <Skeleton variant="rounded" width={36} height={36} sx={{ borderRadius: "10px" }} animation="wave" />
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, py: 2 }}>
            <Skeleton variant="circular" width={160} height={160} animation="wave" />
            <Box sx={{ display: "flex", gap: 2 }}>
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} variant="text" width={60} height={20} animation="wave" />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default DashboardHomeSkeleton;
