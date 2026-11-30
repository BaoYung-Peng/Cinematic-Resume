<script setup lang="ts">
import { PRODUCTION_CREDITS } from "../config/screening";
</script>

<template>
  <section
    id="craft"
    aria-labelledby="craft-heading"
    class="scroll-mt-20 border-t border-[#222738] py-12 sm:py-16 lg:py-20"
  >
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="font-[family-name:var(--font-mono-code)] text-xs tracking-[0.14em] text-[#9BA6E8]">
          Production Credits
        </p>
        <h2
          id="craft-heading"
          class="mt-2 font-[family-name:var(--font-serif-display)] text-2xl font-semibold tracking-[0.04em] text-[#F2EFE9] sm:text-3xl"
        >
          本片製作技術
        </h2>
      </div>

      <!-- 靜態無框文字說明，清楚區分已執行工作與剪輯規劃 -->
      <p class="text-xs text-[#9BA4C2]">
        已執行工作 01–03
        <span aria-hidden="true" class="mx-2 text-[#4A5372]">
          ·
        </span>
        剪輯規劃 04（以全幕劇本為目標）
      </p>
    </div>

    <dl class="mt-8 border-b border-[#1E2334]">
      <div
        v-for="item in PRODUCTION_CREDITS"
        :key="item.index"
        class="grid gap-5 border-t border-[#1E2334] py-7 lg:grid-cols-12 lg:gap-12"
      >
        <!-- 左側：序號、技術名稱與明確的執行／規劃狀態文字（無膠囊） -->
        <dt class="lg:col-span-4">
          <div class="flex items-baseline gap-3">
            <span class="font-[family-name:var(--font-mono-code)] text-xs tabular-nums text-[#7F8AC8]">
              {{ item.index }}
            </span>
            <span class="text-base font-semibold tracking-[0.02em] text-[#F2EFE9]">
              {{ item.title }}
            </span>
          </div>

          <p
            class="mt-2 pl-7 font-[family-name:var(--font-mono-code)] text-xs tracking-[0.06em]"
            :class="item.status === '剪輯規劃' ? 'text-[#D8C79E]' : 'text-[#9BA6E8]'"
          >
            階段標示：{{ item.status }}
          </p>
        </dt>

        <!-- 右側：核心作法 + 本片實例 -->
        <dd class="space-y-4 lg:col-span-8">
          <p class="max-w-[68ch] text-base leading-[1.8] text-[#D6DAE6]">
            {{ item.summary }}
          </p>

          <div class="border-t border-[#171C2B] pt-3.5">
            <p class="text-xs font-medium tracking-[0.06em] text-[#9BA6E8]">
              {{ item.exampleLabel }}
            </p>
            <p class="mt-1.5 max-w-[68ch] text-sm leading-[1.75] text-[#A5ACC2]">
              {{ item.example }}
            </p>
          </div>
        </dd>
      </div>
    </dl>
  </section>
</template>
