'use client';

import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  IconButton,
  useTheme,
} from '@mui/material';
import {
  Receipt as ReceiptIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { usePathname } from 'next/navigation';

const DRAWER_WIDTH = 280;

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  description?: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'billing',
    label: 'สร้างบิลยอดเรียกเก็บเงิน',
    icon: <ReceiptIcon />,
    path: '/',
    description: 'สร้างและส่งบิลผ่าน LINE',
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ open, onToggle }) => {
  const theme = useTheme();

  return (
    <>
      {/* Mobile Menu Button */}
      <IconButton
        onClick={onToggle}
        sx={{
          display: { md: 'none' },
          position: 'fixed',
          top: 16,
          left: 16,
          zIndex: theme.zIndex.appBar + 1,
          bgcolor: 'background.paper',
          boxShadow: 2,
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Sidebar Drawer */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={onToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: DRAWER_WIDTH,
            bgcolor: 'background.paper',
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        <SidebarContent onToggle={onToggle} />
      </Drawer>

      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: DRAWER_WIDTH,
            bgcolor: 'background.paper',
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
        open
      >
        <SidebarContent onToggle={onToggle} />
      </Drawer>
    </>
  );
};

interface SidebarContentProps {
  onToggle: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({ onToggle }) => {
  const theme = useTheme();
  const pathname = usePathname();

  const handleNavigation = (path: string) => {
    if (path !== pathname) {
      window.location.href = path;
    }
    // ปิด sidebar บน mobile
    if (theme.breakpoints.down('md')) {
      onToggle();
    }
  };

  const isActive = (path: string) => pathname === path;

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box
        sx={{
          p: 3,
          borderBottom: `1px solid ${theme.palette.divider}`,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        }}
      >
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6" fontWeight="bold">
            LINE Billing
          </Typography>
          <IconButton
            onClick={onToggle}
            sx={{
              display: { md: 'none' },
              color: 'inherit',
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
          ระบบจัดการบิลยอดเรียกเก็บเงิน
        </Typography>
      </Box>

      {/* Navigation Menu */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        <List sx={{ p: 2 }}>
          {menuItems.map((item) => (
            <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                  borderRadius: 2,
                  bgcolor: isActive(item.path) ? 'primary.light' : 'transparent',
                  color: isActive(item.path) ? 'primary.contrastText' : 'inherit',
                  '&:hover': {
                    bgcolor: isActive(item.path) ? 'primary.light' : 'action.hover',
                  },
                  '&.Mui-selected': {
                    bgcolor: 'primary.light',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive(item.path) ? 'primary.contrastText' : 'inherit',
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  secondary={item.description}
                  primaryTypographyProps={{
                    fontWeight: isActive(item.path) ? 600 : 400,
                  }}
                  secondaryTypographyProps={{
                    fontSize: '0.75rem',
                  }}
                  sx={{
                    '& .MuiListItemText-secondary': {
                      opacity: isActive(item.path) ? 0.9 : 0.7,
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: `1px solid ${theme.palette.divider}`,
          textAlign: 'center',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Version 1.0.0
        </Typography>
      </Box>
    </Box>
  );
};
