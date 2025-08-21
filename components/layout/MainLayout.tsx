import MainDrawer from "@/components/layout/MainDrawer";
import {
    Divider,
    IconButton,
    List,
    Menu,
    MenuItem,
    MenuList,
    Typography,
} from "@mui/material";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import { ROUTE } from "@/utils/constant";
import HomeIcon from "@mui/icons-material/Home";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import GroupsIcon from "@mui/icons-material/Groups";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import { useAuthContext } from "@/contexts/AuthContext";

type Props = {
    children: React.ReactNode;
    title?: string;
    customTitle?: React.ReactNode;
    defaultHideDrawer?: boolean;
};

function ItemList({
    item,
    pathname,
}: {
    item: {
        label: string;
        icon: React.JSX.Element;
        url: string;
    };
    pathname: string;
}) {
    const router = useRouter();
    return (
        <ListItem disablePadding>
            <ListItemButton
                onClick={() => router.push(item.url)}
                selected={pathname === item.url}
            >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText
                    primary={item.label}
                    slotProps={{
                        primary: {
                            className: "font-primary",
                        },
                    }}
                />
            </ListItemButton>
        </ListItem>
    );
}

export default function MainLayout({
    children,
    title,
    customTitle,
    defaultHideDrawer,
}: Props) {
    const { logout, isAuthenticated, profile } = useAuthContext();
    const pathname = usePathname();

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
    };

    return (
        <MainDrawer
            title={title}
            customTitle={customTitle}
            defaultHideDrawer={defaultHideDrawer}
            menus={
                <>
                    <List>
                        <ItemList
                            item={{
                                label: "Home",
                                icon: <HomeIcon />,
                                url: ROUTE.ADMIN.URL,
                            }}
                            pathname={pathname}
                        />
                    </List>

                    <Divider textAlign="left" variant="fullWidth">
                        Data Management
                    </Divider>
                    <List>
                        {[
                            {
                                label: ROUTE.ADMIN.MANAGE_TASK.LABEL,
                                icon: <LeaderboardIcon />,
                                url: ROUTE.ADMIN.MANAGE_TASK.URL,
                            },
                            {
                                label: ROUTE.ADMIN.MANAGE_APPLICANT.LABEL,
                                icon: <GroupsIcon />,
                                url: ROUTE.ADMIN.MANAGE_APPLICANT.URL,
                            },
                        ].map((item, idx) => (
                            <ItemList
                                key={idx}
                                item={item}
                                pathname={pathname}
                            />
                        ))}
                    </List>
                </>
            }
            action={
                <>
                    <IconButton
                        size="large"
                        aria-label="account of current user"
                        aria-controls="menu-appbar"
                        aria-haspopup="true"
                        color="inherit"
                        onClick={handleMenu}
                    >
                        <AccountCircleIcon />
                    </IconButton>
                    <Menu
                        id="menu-appbar"
                        anchorEl={anchorEl}
                        anchorOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                        open={Boolean(anchorEl)}
                        onClose={handleCloseMenu}
                    >
                        <MenuList>
                            {isAuthenticated === "authenticated" && (
                                <MenuItem>
                                    <ListItemIcon>
                                        <PersonIcon fontSize="small" />
                                    </ListItemIcon>
                                    {profile ? (
                                        <ListItemText secondary={profile.email}>
                                            {profile.name}
                                        </ListItemText>
                                    ) : (
                                        "Profile"
                                    )}
                                </MenuItem>
                            )}
                            {isAuthenticated === "authenticated" && (
                                <MenuItem onClick={logout}>
                                    <ListItemIcon>
                                        <LogoutIcon
                                            fontSize="small"
                                            color="error"
                                        />
                                    </ListItemIcon>
                                    <Typography color="error">
                                        Logout
                                    </Typography>
                                </MenuItem>
                            )}
                        </MenuList>
                    </Menu>
                </>
            }
        >
            {children}
        </MainDrawer>
    );
}
