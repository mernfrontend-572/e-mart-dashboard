import { FolderTree, LayoutDashboard, Package, ShoppingCart, User, User2 } from "lucide-react";
import { Link } from "react-router";
import { Sidebar, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";

export function AppSidebar() {
    return (
        <Sidebar>
            <SidebarHeader>
                <h3>E MART</h3>
            </SidebarHeader>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link to="/dashboard" />}>
                        <LayoutDashboard />
                        <span>Overview</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link to="/dashboard/category" />}>
                        <FolderTree />
                        <span>Category</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link to="/dashboard/product" />}>
                        <Package />
                        <span>Product</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link to="/dashboard/order" />}>
                        <ShoppingCart />
                        <span>Order</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link to="/dashboard/profile" />}>
                        <User />
                        <span>Profile</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton>
                            <User2 /> Username
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
