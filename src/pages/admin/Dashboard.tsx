// src/pages/admin/Dashboard.tsx
import React from "react";
import styles from "../../styles/Dashboard.module.css";
import {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Image,
  Check,
  UserPlus,
  Megaphone
} from "lucide-react";

interface Metric {
  title: string;
  value: string;
  icon: React.ElementType;
  change: string;
}

interface Product {
  name: string;
  category: string;
  sold: number;
  revenue: string;
}

interface Activity {
  title: string;
  description: string;
  time: string;
  icon: React.ElementType;
}

export const Dashboard: React.FC = () => {

  const metrics: Metric[] = [
    { title: "Total Revenue", value: "$128,430", icon: DollarSign, change: "+12.4%" },
    { title: "Total Orders", value: "1,240", icon: ShoppingBag, change: "+8.1%" },
    { title: "Total Products", value: "458", icon: Package, change: "+3.2%" },
    { title: "Total Customers", value: "892", icon: Users, change: "+18.7%" }
  ];

  const products: Product[] = [
    {
      name: "Wireless Headphones Pro",
      category: "Electronics",
      sold: 420,
      revenue: "$24,900"
    },
    {
      name: "Smart Fitness Tracker",
      category: "Wearables",
      sold: 315,
      revenue: "$18,200"
    },
    {
      name: "Ergonomic Office Chair",
      category: "Furniture",
      sold: 89,
      revenue: "$15,450"
    }
  ];

  const activities: Activity[] = [
    {
      title: "New bulk order received",
      description: "Order #8492 by Corporate Solutions Ltd.",
      time: "10 minutes ago",
      icon: Check
    },
    {
      title: "New vendor registered",
      description: "Global Tech Hub joined the marketplace.",
      time: "45 minutes ago",
      icon: UserPlus
    },
    {
      title: "System Maintenance Scheduled",
      description: "Cloud infrastructure update scheduled for midnight.",
      time: "3 hours ago",
      icon: Megaphone
    }
  ];

  return (
    <div className={styles.dashboard}>

      {/* Metrics */}
      <div className={styles.metricsGrid}>
        {metrics.map((metric, index) => {
          const Icon = metric.icon;

          return (
            <div key={index} className={styles.metricCard}>
              <div className={styles.metricIcon}>
                <Icon size={22} />
              </div>

              <div className={styles.metricBody}>
                <p className={styles.metricTitle}>{metric.title}</p>
                <h3 className={styles.metricValue}>{metric.value}</h3>
              </div>

              <span className={styles.metricChange}>{metric.change}</span>
            </div>
          );
        })}
      </div>

      {/* Sales Chart */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h3>Sales Overview</h3>
            <p>Global performance trend</p>
          </div>
        </div>

        <div className={styles.chartContainer}>
          <svg viewBox="0 0 1000 250" className={styles.chart}>
            <defs>
              <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#ec1380" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ec1380" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#ec1380" />
                <stop offset="100%" stopColor="#ec1380" stopOpacity="0.6" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid lines */}
            <line x1="0" x2="1000" y1="50" y2="50" stroke="currentColor" strokeOpacity="0.06" />
            <line x1="0" x2="1000" y1="125" y2="125" stroke="currentColor" strokeOpacity="0.06" />
            <line x1="0" x2="1000" y1="200" y2="200" stroke="currentColor" strokeOpacity="0.06" />

            {/* Area fill */}
            <path
              d="M0,180 C100,160 150,195 200,190 C300,182 350,145 400,140 C500,132 550,105 600,100 C700,95 750,128 800,130 C900,132 950,65 1000,60 V250 H0 Z"
              fill="url(#chartGradient)"
            />

            {/* Line */}
            <path
              d="M0,180 C100,160 150,195 200,190 C300,182 350,145 400,140 C500,132 550,105 600,100 C700,95 750,128 800,130 C900,132 950,65 1000,60"
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#glow)"
            />

            {/* Data points */}
            {[
              [0, 180], [200, 190], [400, 140], [600, 100], [800, 130], [1000, 60]
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" fill="white" stroke="#ec1380" strokeWidth="2.5" opacity="0.9" />
            ))}
          </svg>

          <div className={styles.chartMonths}>
            <span>JAN</span>
            <span>FEB</span>
            <span>MAR</span>
            <span>APR</span>
            <span>MAY</span>
            <span>JUN</span>
            <span>JUL</span>
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div className={styles.bottomGrid}>

        {/* Top Selling Products */}
        <div className={styles.sectionCard}>
          <div className={styles.sectionHeader}>
            <h3>Top Selling Products</h3>
          </div>

          <div className={styles.productList}>
            {products.map((product, index) => (
              <div key={index} className={styles.productItem}>

                <div className={styles.productLeft}>
                  <span className={styles.productRank}>#{index + 1}</span>

                  <div className={styles.productIcon}>
                    <Image size={18} />
                  </div>

                  <div>
                    <p className={styles.productName}>{product.name}</p>
                    <span className={styles.productMeta}>
                      {product.category} • {product.sold} Sold
                    </span>
                  </div>
                </div>

                <div className={styles.productRevenue}>
                  {product.revenue}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className={styles.sectionCard}>
          <div className={styles.sectionHeader}>
            <h3>Recent Activity</h3>
          </div>

          <div className={styles.activityList}>
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className={styles.activityItem}>

                  <div className={styles.activityIcon}>
                    <Icon size={16} />
                  </div>

                  <div className={styles.activityContent}>
                    <p className={styles.activityTitle}>{activity.title}</p>
                    <span className={styles.activityDesc}>
                      {activity.description}
                    </span>
                    <span className={styles.activityTime}>
                      {activity.time}
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};