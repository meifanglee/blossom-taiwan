import { createContext, useContext } from "react";

export type Language = "en" | "zh-TW";

export const translations = {
  en: {
    nav: {
      home: "Home",
      shop: "Shop",
      account: "Account",
      admin: "Admin",
      cart: "Cart",
    },
    hero: {
      title: "Fresh, Artisanal Flowers, Delivered Locally.",
      subtitle: "Experience the beauty of Taiwan's finest blooms.",
      cta: "Shop All Bouquets",
      checkZip: "Check Delivery Availability",
    },
    product: {
      seasonal: "Seasonal",
      addVase: "Add Glass Vase",
      addChocolates: "Add Chocolates",
      addToCart: "Add to Cart",
      deliveryDate: "Select Delivery Date",
    },
    checkout: {
      title: "Secure Checkout",
      step1: "Cart",
      step2: "Delivery",
      step3: "Payment",
      payNow: "Pay Now",
      summary: "Order Summary",
      deliveryFee: "Delivery Fee",
      total: "Total",
    },
    account: {
      welcome: "Welcome back",
      gdprTitle: "Data & Privacy",
      exportData: "Export My Data",
      deleteAccount: "Delete My Account",
      marketing: "I consent to receive marketing emails",
      save: "Save Changes",
    },
  },
  "zh-TW": {
    nav: {
      home: "首頁",
      shop: "商店",
      account: "會員中心",
      admin: "管理員",
      cart: "購物車",
    },
    hero: {
      title: "新鮮手作花藝，在地配送",
      subtitle: "體驗台灣最美的盛開時刻",
      cta: "瀏覽所有花束",
      checkZip: "查詢配送範圍",
    },
    product: {
      seasonal: "季節限定",
      addVase: "加購玻璃花瓶",
      addChocolates: "加購巧克力",
      addToCart: "加入購物車",
      deliveryDate: "選擇配送日期",
    },
    checkout: {
      title: "安全結帳",
      step1: "購物車",
      step2: "配送資訊",
      step3: "付款",
      payNow: "立即付款",
      summary: "訂單摘要",
      deliveryFee: "運費",
      total: "總計",
    },
    account: {
      welcome: "歡迎回來",
      gdprTitle: "資料與隱私",
      exportData: "匯出我的資料",
      deleteAccount: "刪除我的帳號",
      marketing: "我同意接收行銷郵件",
      save: "儲存變更",
    },
  },
};

export const I18nContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof translations)["en"];
}>({
  lang: "en",
  setLang: () => {},
  t: translations["en"],
});

export const useI18n = () => useContext(I18nContext);
