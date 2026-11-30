<script setup lang="ts">
import { PRODUCTION_CREDITS } from "../config/screening";

const statusClasses = {
  已執行: "text-[#C3CCFF]",
  剪輯規劃: "text-[#DFCBA5]",
  後續規劃: "text-[#ADB5CD]",
};
</script>

<template>
  <section id="craft" aria-labelledby="craft-heading" class="portfolio-section">
    <p lang="en" class="section-kicker">Production Breakdown</p>
    <h2 id="craft-heading" class="section-heading">本片製作技術</h2>

    <table aria-labelledby="craft-heading" class="mt-7 w-full table-fixed border-collapse text-left">
      <thead class="border-b border-[#38415A] text-sm text-[#9FA8C7]">
        <tr>
          <th scope="col" class="w-[36%] py-3 pr-2 font-medium sm:w-[32%] sm:pr-6">製作項目</th>
          <th scope="col" class="py-3 pr-2 font-medium sm:pr-6">內容</th>
          <th scope="col" class="w-[4.5rem] py-3 text-right font-medium sm:w-28">製作狀態</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#242A3C] border-b border-[#242A3C]">
        <tr v-for="item in PRODUCTION_CREDITS" :key="item.index" class="align-top">
          <th scope="row" class="py-4 pr-2 text-sm font-semibold leading-relaxed sm:py-5 sm:pr-6 sm:text-base">
            <span class="mr-2 font-[family-name:var(--font-mono-code)] text-xs font-normal tabular-nums text-[#9BA6E8]">
              {{ item.index }}
            </span>
            {{ item.title }}
          </th>
          <td class="py-4 pr-2 text-sm leading-relaxed text-[#C5CADB] [overflow-wrap:anywhere] sm:py-5 sm:pr-6 sm:text-base">
            {{ item.summary }}
          </td>
          <td class="py-4 text-right text-sm font-medium leading-relaxed whitespace-nowrap sm:py-5" :class="statusClasses[item.status]">
            {{ item.status }}
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
