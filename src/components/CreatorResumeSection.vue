<script setup lang="ts">
import { CREATOR_PROFILE } from "../config/screening";
</script>

<template>
  <section
    id="resume"
    aria-labelledby="resume-heading"
    class="scroll-mt-20 border-t border-[#222738] py-12 sm:py-16 lg:py-20"
  >
    <div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- 左側創作者標題 -->
      <div class="lg:col-span-4">
        <p class="font-[family-name:var(--font-mono-code)] text-xs tracking-[0.14em] text-[#9BA6E8]">
          {{ CREATOR_PROFILE.kicker }}
        </p>
        <h2
          id="resume-heading"
          class="mt-2 font-[family-name:var(--font-serif-display)] text-2xl font-semibold tracking-[0.04em] text-[#F2EFE9] sm:text-3xl"
        >
          {{ CREATOR_PROFILE.name }}
        </h2>
        <p class="mt-2 text-sm text-[#A5ACC2]">創作者履歷</p>
      </div>

      <!-- 右側履歷主內容 -->
      <div class="lg:col-span-8">
        <h3 class="text-lg font-semibold tracking-[0.03em] text-[#F2EFE9] sm:text-xl">
          {{ CREATOR_PROFILE.targetRole }}
        </h3>

        <p class="mt-3 max-w-[66ch] text-base leading-[1.85] text-[#D1D5E2]">
          {{ CREATOR_PROFILE.summary }}
        </p>

        <p class="mt-3 text-sm text-[#B8C0DC]">
          {{ CREATOR_PROFILE.education }}
        </p>

        <!-- 能力結構清單 -->
        <dl class="mt-8 border-t border-[#1D2233]">
          <div
            v-for="area in CREATOR_PROFILE.focusAreas"
            :key="area.label"
            class="grid gap-1.5 border-b border-[#1D2233] py-4 sm:grid-cols-12 sm:gap-6"
          >
            <dt class="text-xs font-medium tracking-[0.06em] text-[#9BA6E8] sm:col-span-3 sm:pt-0.5">
              {{ area.label }}
            </dt>
            <dd class="text-sm leading-[1.7] text-[#C8CDDC] sm:col-span-9">
              {{ area.value }}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
