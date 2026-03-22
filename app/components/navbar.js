
"use client";

import {
  Avatar,
  Menu,
  MenuItem,
  Divider
} from "@mui/material";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useDrawer } from "../context/DrawerContext";
import { Badge } from "@mui/material";
import { useEffect, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Button,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 220;

export default function AdminNavbar() {
  const router = useRouter();
  const { open, toggleDrawer } = useDrawer();
  const { data: session } = useSession();
  const role = session?.user?.role;
  const name = session?.user?.name;
  const [pendingCount, setPendingCount] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);

  const menuItems = [
    { label: "Employee", path: "/admin/employee", roles: ["admin"] },
    { label: "Attendance", path: "/components/attendance", roles: ["admin", "employee"] },
    { label: "Leave", path: "/employee/leave", roles: ["employee"] },
    { label: "Leave Request", path: "/admin/leaves", roles: ["admin"] },
    { label: "Leave Update", path: "/employee/leave_update", roles: ["employee"] }
  ];

  const filteredMenu = menuItems.filter((item) =>
    item.roles.includes(role)
  );

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const fetchPendingCount = async () => {
    try {
      const res = await fetch("/api/leave/pending-count");
      const data = await res.json();
      setPendingCount(data.count);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (role === "admin") {
      fetchPendingCount();

      const interval = setInterval(fetchPendingCount, 5000);
      return () => clearInterval(interval);
    }
  }, [role]);


  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };
  return (
    <Box>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: "linear-gradient(90deg,#1976d2,#42a5f5)",
          boxShadow: 3
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: "bold", letterSpacing: 1 }}
          >
            HR Management
          </Typography>

          <Avatar
            onClick={handleAvatarClick}
            sx={{
              cursor: "pointer",
              bgcolor: "#1565c0",
              mr: 2
            }}
          >
            {name?.charAt(0)}
          </Avatar>

        </Toolbar>
      </AppBar>
      <Menu
        anchorEl={anchorEl}
        open={openMenu}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >

        <MenuItem disabled>
          <strong>{name}</strong>
        </MenuItem>

        <MenuItem disabled>
          {session?.user?.email}
        </MenuItem>

        <MenuItem disabled>
          Role: {role}
        </MenuItem>

        <Divider />

        <MenuItem
          onClick={() => {
            handleClose();
            handleLogout();
          }}
        >
          Logout
        </MenuItem>

      </Menu>


      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#f5f7fb",
            borderRight: "1px solid #e0e0e0",
            // marginTop: "64px",
          },
        }}
      >
        <Toolbar />
        <List sx={{ mt: 2 }}>
          {filteredMenu.map((item) => (
            <ListItemButton
              key={item.label}
              onClick={() => {
                router.push(item.path);
              }}
              sx={{
                mx: 1,
                borderRadius: 2,
                mb: 1,
                "&:hover": {
                  backgroundColor: "#e3f2fd",
                  transform: "translateX(3px)",
                  transition: "0.2s"
                }
              }}
            >
              <ListItemText
                primary={
                  item.label === "Leave Request" && role === "admin" ? (
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                      {item.label}

                      <Badge
                        badgeContent={pendingCount}
                        color="error"
                        invisible={pendingCount === 0}
                      />
                    </Box>
                  ) : (
                    item.label
                  )
                }
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
