"use client";

import { OpportunityCards } from "@/components/ui/OpportunityCards";
import { opportunityData } from "../data/vendor-data";
import { FloatingStatCard } from "./FloatingStatCard";
import { CategoryDropdownCard } from "./CategoryDropdownCard";
import { OrderStatusCard } from "./OrderStatusCard";
import { Icon } from "@/components/ui/Icon";
import {
  BubbleTea02Icon,
  CarrotIcon,
  CherryIcon,
  DonutIcon,
  HamIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

const overlays = {
  customers: (
    <FloatingStatCard
      x={186}
      y={40}
      width={120}
      icon={<Icon icon={UserGroupIcon} size={22} strokeWidth={1.5} />}
      label="Customers"
      value={32000}
      suffix="+"
    />
  ),
  store: (
    <CategoryDropdownCard
      x={201}
      y={98.5}
      width={120}
      label="Category"
      options={[
        {
          label: "Vegetables",
          icon: <Icon icon={CarrotIcon} size={12} strokeWidth={1.5} />,
        },
        {
          label: "Fresh fruits",
          icon: <Icon icon={CherryIcon} size={12} strokeWidth={1.5} />,
        },
        {
          label: "Meat & Poultry",
          icon: <Icon icon={HamIcon} size={12} strokeWidth={1.5} />,
        },
        {
          label: "Snacks",
          icon: <Icon icon={DonutIcon} size={12} strokeWidth={1.5} />,
        },
        {
          label: "Beverages",
          icon: <Icon icon={BubbleTea02Icon} size={12} strokeWidth={1.5} />,
        },
      ]}
    />
  ),
  orders: (
    <OrderStatusCard
      x={161.8}
      y={29.2}
      width={158.8}
      title="Total Orders"
      total={128}
      orders={[
        { id: "#GRC-1042", status: "ready" },
        { id: "#GRC-1012", status: "picked-up" },
        { id: "#GRC-1008", status: "pending", live: true },
      ]}
    />
  ),
};

export function OpportunitySection() {
  return (
    <OpportunityCards
      heading={opportunityData.heading}
      cards={opportunityData.cards}
      overlays={overlays}
    />
  );
}
