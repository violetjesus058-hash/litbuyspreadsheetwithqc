<script setup>
import { computed, ref, watch } from 'vue';
import { Content, useData } from 'vitepress';
import { siteName, guides, catalog, productRel, discord, communityRel } from './site-data.js';
import HomePage from './HomePage.vue';
import SiteFooter from './SiteFooter.vue';
import Icon from './Icon.vue';
const { page, frontmatter } = useData();
const home = computed(() => frontmatter.value.layout === 'home');
const menu = ref(null);
const related = computed(() => guides.filter(g => g.href.slice(1) + '.md' !== page.value.relativePath).slice(0, 2));
function closeMenu() { if (menu.value) menu.value.open = false; }
watch(() => page.value.relativePath, closeMenu);
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header"><div class="header-inner section-wrap"><a class="brand" href="/" :aria-label="siteName + ' home'"><img src="/favicon.png" :alt="siteName + ' independent order-help logo'" width="44" height="44"><span>LITBUY<span>SPREADSHEET WITH QC</span></span></a><nav class="desktop-nav" aria-label="Main navigation"><a href="/#case-desk">Case desk</a><a href="/qc-issues">QC questions</a><a href="/shipping-issues">Shipping issues</a><a href="/guide">How it works</a></nav><a class="button cyan header-cta" :href="catalog({}, 'nav')" target="_blank" :rel="productRel">Browse finds <Icon name="external" /></a><details class="mobile-menu" ref="menu"><summary>Menu <span aria-hidden="true">+</span></summary><nav aria-label="Mobile navigation" @click="closeMenu"><a href="/#case-desk">Case desk</a><a href="/qc-issues">QC questions</a><a href="/order-issues">Order issues</a><a href="/shipping-issues">Shipping issues</a><a href="/guide">How it works</a><a :href="catalog({}, 'nav_mobile')" target="_blank" :rel="productRel">Browse finds ↗</a><a :href="discord" target="_blank" :rel="communityRel">Discord ↗</a></nav></details></div></header>
  <HomePage v-if="home" />
  <main v-else-if="page.isNotFound" id="main-content" class="not-found section-wrap"><span class="eyebrow">OFF THE INDEX / 404</span><h1>This page is not in the field notes.</h1><p>Return to the guide or choose a problem from the case desk.</p><a class="button navy" href="/">Back to the homepage <Icon name="arrow" /></a></main>
  <main v-else id="main-content" class="article-shell section-wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{{ frontmatter.kicker || 'Field notes' }}</span></nav><div class="article-grid"><article><div class="article-meta"><span class="eyebrow">{{ frontmatter.kicker || 'INDEPENDENT FIELD NOTES' }}</span><span v-if="frontmatter.readTime">{{ frontmatter.readTime }}</span></div><Content class="prose" /><section v-if="frontmatter.readTime" class="related"><h2>Another useful check.</h2><a v-for="g in related" :key="g.href" :href="g.href">{{ g.title }} <Icon name="arrow" /></a></section></article><aside class="article-aside"><div class="aside-box"><span class="eyebrow">FROM A QUESTION TO A MESSAGE</span><h2>Evidence first.<br>Then the next step.</h2><p>Use the case desk for a stage-aware starting point and a template to adapt in official support.</p><a class="button cyan" href="/#case-desk">Open the case desk <Icon name="arrow" /></a><a class="text-link light" :href="catalog({}, 'article_aside')" target="_blank" :rel="productRel">Explore Litbuy finds <Icon name="external" /></a></div><div class="aside-help"><h2>Community is not account support.</h2><p>Discuss finds and after-sales experiences. Ask Litbuy directly for official changes, claims or refunds.</p><a class="text-link" :href="discord" target="_blank" :rel="communityRel">Talk on Discord <Icon name="external" /></a></div></aside></div></main>
  <SiteFooter />
</template>
