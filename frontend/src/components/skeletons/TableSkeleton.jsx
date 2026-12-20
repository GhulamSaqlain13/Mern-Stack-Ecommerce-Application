import React from "react";
import {
  Box,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

const cardStyles = {
  bgcolor: "#FFFFFF",
  border: "1px solid #EEECEA",
  borderRadius: "24px",
  overflow: "hidden",
  boxSizing: "border-box",
};

const TableSkeleton = ({ columns = 5, rows = 6, hasAvatar = false }) => {
  return (
    <Box sx={cardStyles}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#0F0F10" }}>
              {Array.from({ length: columns }).map((_, i) => (
                <TableCell key={i} sx={{ py: 2, borderBottom: "none" }}>
                  <Skeleton
                    variant="text"
                    width={i === 0 ? 80 : 100}
                    height={20}
                    animation="wave"
                    sx={{ bgcolor: "rgba(255,255,255,0.1)" }}
                  />
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <TableRow
                key={rowIndex}
                sx={{ bgcolor: rowIndex % 2 === 0 ? "#FFFFFF" : "#FAFAF9" }}
              >
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <TableCell key={colIndex}>
                    {colIndex === 0 && hasAvatar ? (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Skeleton variant="rounded" width={48} height={48} animation="wave" />
                        <Skeleton variant="text" width={100} animation="wave" />
                      </Box>
                    ) : colIndex === columns - 1 ? (
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Skeleton variant="circular" width={32} height={32} animation="wave" />
                        <Skeleton variant="circular" width={32} height={32} animation="wave" />
                      </Box>
                    ) : (
                      <Skeleton
                        variant="text"
                        width={colIndex === 1 ? 120 : 80}
                        animation="wave"
                      />
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default TableSkeleton;
