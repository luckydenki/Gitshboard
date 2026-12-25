---
layout: page
title: API 명세
sidebar: false
---

<script setup>
import { onMounted, onBeforeUnmount, useTemplateRef } from 'vue';
import { createApiReference } from '@scalar/api-reference';
import '@scalar/api-reference/style.css';
import specification from '../../generated/openapi.json';

const container = useTemplateRef('scalar');
let reference;
onMounted(() => {
  reference = createApiReference(container.value, {
    content: specification,
    theme: 'default',
    showSidebar: true,
    showDeveloperTools: 'never',
    withDefaultFonts: false,
    hideClientButton: true,
    agent: { disabled: true }
  });
});
onBeforeUnmount(() => reference?.destroy());
</script>

<div ref="scalar" style="--scalar-custom-header-height: var(--vp-nav-height)"></div>
