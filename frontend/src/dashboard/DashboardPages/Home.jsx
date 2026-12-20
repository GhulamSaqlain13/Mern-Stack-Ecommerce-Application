import { Box, Typography, Button } from "@mui/material";
import DashboardHomeSkeleton from "../../components/skeletons/DashboardHomeSkeleton";
import { BarChart, PieChart } from "@mui/x-charts";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnalyticStats } from "../../app/slices/analyticsSlice";

const TrendingUpIcon = () => (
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
    <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
  </svg>
);

const GridIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
  >
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </svg>
);

const CheckCircleIcon = () => (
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
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.5 12.2l2.4 2.3 4.6-4.8" />
  </svg>
);

const CalendarIcon = () => (
  <svg
    width="16"
    height="16"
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

const DownloadIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

const PaymentIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="M3 10h18M7 15h3" />
  </svg>
);

const TruckIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8" />
    <circle cx="6" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);

const cardStyles = {
  bgcolor: "#FFFFFF",
  border: "1px solid #EEECEA",
  borderRadius: "24px",
  p: { xs: "20px 24px", md: "28px 32px" },
  boxSizing: "border-box",
};

const sectionTitleStyles = {
  margin: 0,
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: "22px",
  fontWeight: 600,
};

const Home = () => {
  const dispatch = useDispatch();
  const { stats, monthlySales, paymentStats, orderStatusStats, loading, error } = useSelector(
    (state) => state.analytic
  );

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const chartData = months.map((month, index) => {
    const sale = monthlySales.find((m) => m.month === index + 1);
    return { month, sales: sale ? sale.totalSales : 0 };
  });

  const hasMonthlyData = chartData.some((d) => d.sales > 0);
  const maxSales = Math.max(...chartData.map((d) => d.sales), 0);

  const paymentColors = ["#4169E1", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];
  const paymentChartData = (paymentStats || []).map((p, index) => ({
    label: p._id,
    value: p.count,
    color: paymentColors[index % paymentColors.length],
  }));

  const orderStatusChartData = (orderStatusStats || []).map((o) => ({
    label: o._id,
    value: o.count,
  }));

  const totalOrders = orderStatusChartData.reduce((sum, o) => sum + o.value, 0);

  useEffect(() => {
    dispatch(fetchAnalyticStats());
  }, [dispatch]);

  // Show loading state
  if (loading) {
    return <DashboardHomeSkeleton />;
  }

  // Show error state
  if (error) {
    return (
      <Box
        sx={{
          ...cardStyles,
          textAlign: "center",
          py: 8,
        }}
      >
        <Typography sx={{ color: "#C8312F", fontSize: "16px", fontWeight: 500 }}>
          Failed to load dashboard data
        </Typography>
        <Typography sx={{ color: "#57534E", fontSize: "14px", mt: 1 }}>
          Please make sure the backend server is running.
        </Typography>
        <Button
          onClick={() => dispatch(fetchAnalyticStats())}
          sx={{
            mt: 3,
            borderRadius: "999px",
            bgcolor: "#C8312F",
            color: "#fff",
            px: 3,
            "&:hover": { bgcolor: "#a82826" },
          }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  const statCards = [
    {
      title: "Total Sales",
      value: `$${stats.totalRevenue || 0}`,
      badge: "Revenue",
      icon: <TrendingUpIcon />,
      bgColor: "#FDECEC",
      iconBg: "#C8312F",
      iconShadow: "0 8px 18px -8px rgba(200,49,47,.8)",
      badgeColor: "#8F2422",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders || 0,
      badge: "Orders",
      icon: <GridIcon />,
      bgColor: "#FFF4E0",
      iconBg: "#E07B1A",
      iconShadow: "0 8px 18px -8px rgba(224,123,26,.8)",
      badgeColor: "#8A4A0C",
    },
    {
      title: "Product Sold",
      value: stats.totalProducts || 0,
      badge: "Units",
      icon: <CheckCircleIcon />,
      bgColor: "#E3F7EA",
      iconBg: "#15803D",
      iconShadow: "0 8px 18px -8px rgba(21,128,61,.8)",
      badgeColor: "#11632F",
    },
  ];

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
          <Typography
            component="h1"
            sx={{
              margin: 0,
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: { xs: "28px", md: "34px" },
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#0F0F10",
            }}
          >
            Dashboard
          </Typography>
          <Typography
            sx={{
              margin: 0,
              fontSize: "15px",
              color: "#57534E",
            }}
          >
            An overview of your store's sales, orders and payments.
          </Typography>
        </Box>
        <Box sx={{ display: { xs: "none", sm: "flex" }, gap: "10px" }}>
          <Button
            variant="outlined"
            startIcon={<CalendarIcon />}
            sx={{
              height: "44px",
              px: "18px",
              borderRadius: "999px",
              border: "1px solid #E7E5E4",
              bgcolor: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 500,
              color: "#0F0F10",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#F5F5F4",
                border: "1px solid #E7E5E4",
              },
            }}
          >
            This year
          </Button>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            sx={{
              height: "44px",
              px: "20px",
              borderRadius: "999px",
              bgcolor: "#0F0F10",
              fontSize: "14px",
              fontWeight: 600,
              color: "#FFFFFF",
              textTransform: "none",
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#292524",
                boxShadow: "none",
              },
            }}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Row 1: Total Sales + Payment Status */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {/* Total Sales Card */}
        <Box
          component="section"
          sx={{
            ...cardStyles,
            flex: "2 1 560px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography component="h2" sx={sectionTitleStyles}>
              Total Sales
            </Typography>
            <Typography sx={{ fontSize: "13px", color: "#57534E" }}>
              All time
            </Typography>
          </Box>

          {/* Stat Cards Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "18px",
            }}
          >
            {statCards.map((item, index) => (
              <Box
                key={index}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "20px",
                  p: "22px",
                  bgcolor: item.bgColor,
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-3px)",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "14px",
                      bgcolor: item.iconBg,
                      color: "#FFFFFF",
                      display: "grid",
                      placeItems: "center",
                      boxShadow: item.iconShadow,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: item.badgeColor,
                      bgcolor: "#FFFFFF",
                      p: "4px 10px",
                      borderRadius: "999px",
                    }}
                  >
                    {item.badge}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <Typography sx={{ fontSize: "14px", color: "#57534E" }}>
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: { xs: "24px", md: "32px" },
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                      color: "#0F0F10",
                    }}
                  >
                    {item.value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Payment Status Card */}
        <Box
          component="section"
          sx={{
            ...cardStyles,
            flex: "1 1 300px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography component="h2" sx={sectionTitleStyles}>
              Payment Status
            </Typography>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                bgcolor: "#F5F5F4",
                display: "grid",
                placeItems: "center",
                color: "#44403C",
              }}
            >
              <PaymentIcon />
            </Box>
          </Box>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "22px",
              minHeight: "120px",
            }}
          >
            {paymentChartData.length > 0 ? (
              <>
                <PieChart
                  series={[
                    {
                      data: paymentChartData,
                      innerRadius: 30,
                      outerRadius: 50,
                      paddingAngle: 2,
                      cornerRadius: 4,
                      cx: 54,
                      cy: 54,
                    },
                  ]}
                  width={120}
                  height={120}
                  slotProps={{ legend: { hidden: true } }}
                />
                <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {paymentChartData.map((item) => (
                    <Box key={item.label} sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: item.color,
                        }}
                      />
                      <Typography sx={{ fontSize: "14px", color: "#44403C", textTransform: "capitalize" }}>
                        {item.label}
                      </Typography>
                      <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "#1C1917" }}>
                        ({item.value})
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </>
            ) : (
              <>
                <svg width="108" height="108" viewBox="0 0 108 108">
                  <circle
                    cx="54"
                    cy="54"
                    r="40"
                    fill="none"
                    stroke="#F0EEEC"
                    strokeWidth="16"
                  />
                  <circle
                    cx="54"
                    cy="54"
                    r="40"
                    fill="none"
                    stroke="#E7E5E4"
                    strokeWidth="16"
                    strokeDasharray="6 8"
                  />
                </svg>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                    No Data Available
                  </Typography>
                  <Typography
                    sx={{ fontSize: "13px", lineHeight: 1.5, color: "#57534E" }}
                  >
                    Paid and pending payments will show here once orders come in.
                  </Typography>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>

      {/* Row 2: Monthly Sales + Order Status */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {/* Monthly Sales Chart */}
        <Box
          component="section"
          sx={{
            ...cardStyles,
            flex: "3 1 520px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Typography component="h2" sx={sectionTitleStyles}>
                Monthly Sales
              </Typography>
              <Typography sx={{ fontSize: "13px", color: "#57534E" }}>
                Revenue by month, Jan – Dec
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                color: "#44403C",
              }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "3px",
                  bgcolor: "#C8312F",
                }}
              />
              Sales ($)
            </Box>
          </Box>

          <Box sx={{ position: "relative", height: { xs: 250, md: 300 }, overflow: "auto" }}>
            {hasMonthlyData ? (
              <BarChart
                xAxis={[
                  {
                    scaleType: "band",
                    data: chartData.map((d) => d.month),
                    tickLabelStyle: {
                      fontSize: 12,
                      fill: "#57534E",
                    },
                  },
                ]}
                yAxis={[
                  {
                    tickLabelStyle: {
                      fontSize: 12,
                      fill: "#78716C",
                    },
                  },
                ]}
                series={[
                  {
                    data: chartData.map((d) => d.sales),
                    color: "#C8312F",
                  },
                ]}
                height={300}
                sx={{
                  "& .MuiBarElement-root": {
                    rx: 4,
                  },
                }}
              />
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                {/* Y-Axis Labels */}
                <Box sx={{ display: "flex", gap: "14px", flex: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      pb: "26px",
                      fontSize: "12px",
                      color: "#78716C",
                      textAlign: "right",
                      width: "44px",
                    }}
                  >
                    <span>$0</span>
                  </Box>

                  {/* Chart Area */}
                  <Box
                    sx={{
                      position: "relative",
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        flex: 1,
                        borderBottom: "1.5px solid #D6D3D1",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      {/* Grid Lines */}
                      <Box sx={{ borderTop: "1px dashed #E7E5E4" }} />
                      <Box sx={{ borderTop: "1px dashed #E7E5E4" }} />
                      <Box sx={{ borderTop: "1px dashed #E7E5E4" }} />
                      <Box />

                      {/* Bars */}
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          display: "grid",
                          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
                          alignItems: "end",
                          gap: "10px",
                          px: "6px",
                        }}
                      >
                        {months.map((_, i) => (
                          <Box
                            key={i}
                            sx={{
                              height: "4px",
                              borderRadius: "4px 4px 0 0",
                              bgcolor: "#F2C9C8",
                            }}
                          />
                        ))}
                      </Box>

                      {/* No Data Message */}
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          display: "grid",
                          placeItems: "center",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid #EEECEA",
                            boxShadow: "0 10px 30px -12px rgba(15,15,16,.18)",
                            borderRadius: "999px",
                            p: "10px 18px 10px 10px",
                            fontSize: "14px",
                            fontWeight: 500,
                          }}
                        >
                          <Box
                            sx={{
                              width: 30,
                              height: 30,
                              borderRadius: "999px",
                              bgcolor: "#FDECEC",
                              color: "#C8312F",
                              display: "grid",
                              placeItems: "center",
                            }}
                          >
                            <TrendingUpIcon />
                          </Box>
                          No sales recorded yet
                        </Box>
                      </Box>
                    </Box>

                    {/* X-Axis Labels */}
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
                        gap: "10px",
                        p: "8px 6px 0",
                        height: "26px",
                        fontSize: "12px",
                        color: "#57534E",
                        textAlign: "center",
                      }}
                    >
                      {months.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </Box>

        {/* Order Status Card */}
        <Box
          component="section"
          sx={{
            ...cardStyles,
            flex: "2 1 340px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography component="h2" sx={sectionTitleStyles}>
              Order Status
            </Typography>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                bgcolor: "#F5F5F4",
                display: "grid",
                placeItems: "center",
                color: "#44403C",
              }}
            >
              <TruckIcon />
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              textAlign: "center",
              p: "12px 0",
            }}
          >
            {orderStatusChartData.length > 0 ? (
              <>
                <PieChart
                  series={[
                    {
                      data: orderStatusChartData,
                      innerRadius: 50,
                      cx: 80,
                      cy: 80,
                    },
                  ]}
                  width={180}
                  height={180}
                  slotProps={{ legend: { hidden: true } }}
                />
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
                  {orderStatusChartData.map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                      }}
                    >
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "3px",
                          bgcolor: ["#C8312F", "#E07B1A", "#15803D", "#667eea"][index % 4],
                        }}
                      />
                      {item.label}: {item.value}
                    </Box>
                  ))}
                </Box>
              </>
            ) : (
              <>
                <Box sx={{ position: "relative", width: 160, height: 160 }}>
                  <svg width="160" height="160" viewBox="0 0 160 160">
                    <circle
                      cx="80"
                      cy="80"
                      r="62"
                      fill="none"
                      stroke="#F0EEEC"
                      strokeWidth="20"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="62"
                      fill="none"
                      stroke="#E7E5E4"
                      strokeWidth="20"
                      strokeDasharray="8 10"
                    />
                  </svg>
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "30px",
                        fontWeight: 600,
                      }}
                    >
                      {totalOrders}
                    </Typography>
                    <Typography sx={{ fontSize: "12px", color: "#57534E" }}>
                      orders
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                    No Data Available
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      lineHeight: 1.5,
                      color: "#57534E",
                      maxWidth: "260px",
                    }}
                  >
                    Order statuses will appear here as customers start buying.
                  </Typography>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Home;
