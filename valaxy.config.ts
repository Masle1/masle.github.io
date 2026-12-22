import { defineValaxyConfig } from 'valaxy';
import type { UserThemeConfig } from 'valaxy-theme-yun';
import { addonWaline } from "valaxy-addon-waline";
import { addonAlgolia } from 'valaxy-addon-algolia'
import { addonComponents } from "valaxy-addon-components";

// import { addonLightGallery } from 'valaxy-addon-lightgallery';

// add icons what you will need
const safelist = [
  'i-ri-home-line',
]

const colors = ['purple', 'green', 'blue', 'dark']
colors.forEach((c) => {
  safelist.push(...[
    `border-${c}-300`,
    `text-${c}-600`,
    `hover:bg-${c}-600`,
    `dark:text-${c}-300`,
    `focus:ring-${c}-300`,
  ])
})

/**
 * User Config
 */
export default defineValaxyConfig<UserThemeConfig>({
  // site config see site.config.ts

  theme: 'yun',
  

  themeConfig: {
    type: 'nimbo', // 或 'strato'
  },


  siteConfig: {
    // 启用评论
    comment: {
      enable: true
    },
  },
  // 设置 valaxy-addon-waline 配置项
    addons: [
     addonWaline({
       // Waline 配置项，参考 https://waline.js.org/reference/client/props.html
       serverURL: 'https://waline.masle.top/',
     }),
  ],


  unocss: {
    safelist,
  },
})


