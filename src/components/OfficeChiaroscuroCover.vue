<script setup lang="ts">
import { computed, ref } from "vue";

const props = defineProps<{
  stillImageUrl?: string;
  stillAlt: string;
}>();

const failedUrl = ref("");
const showOfficialStill = computed(() => Boolean(props.stillImageUrl && failedUrl.value !== props.stillImageUrl));
</script>

<template>
  <div class="absolute inset-0 overflow-hidden bg-[#06080E]" :aria-hidden="!showOfficialStill">
    <img
      v-if="showOfficialStill"
      :src="stillImageUrl"
      :alt="stillAlt"
      referrerpolicy="no-referrer"
      @error="failedUrl = stillImageUrl ?? ''"
      class="h-full w-full object-cover object-center"
    />
    <svg
      v-else
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full select-none"
      role="img"
      aria-label="崩解 辦公室明暗示意畫面：冷白長條燈、玻璃隔間、深色雙螢幕背板與坐在兩側壓力之間的新人"
    >
      <defs>
        <!-- 深邃暗部空間底層 -->
        <linearGradient id="roomAbyss" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#05070D" />
          <stop offset="48%" stop-color="#080C17" />
          <stop offset="100%" stop-color="#05070E" />
        </linearGradient>

        <!-- 天花板冷白長條燈光束（克制、不泛濫） -->
        <linearGradient id="ceilingLightBeam" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#E6EEFF" stop-opacity="0.22" />
          <stop offset="32%" stop-color="#B8C8EE" stop-opacity="0.08" />
          <stop offset="100%" stop-color="#080C17" stop-opacity="0" />
        </linearGradient>

        <linearGradient id="stripTube" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#CBD8F8" stop-opacity="0.55" />
          <stop offset="45%" stop-color="#F5F8FF" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#DCE6FF" stop-opacity="0.72" />
        </linearGradient>

        <!-- 玻璃隔間微弱反射與藍紫邊緣光 -->
        <linearGradient id="glassPane" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1B2442" stop-opacity="0.22" />
          <stop offset="50%" stop-color="#0E1426" stop-opacity="0.08" />
          <stop offset="100%" stop-color="#1E2548" stop-opacity="0.18" />
        </linearGradient>

        <linearGradient id="glassRimEdge" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6B1FF" stop-opacity="0.9" />
          <stop offset="40%" stop-color="#7584FF" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#4F5AD8" stop-opacity="0.12" />
        </linearGradient>

        <linearGradient id="glassTopRim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6D7CFF" stop-opacity="0.18" />
          <stop offset="52%" stop-color="#B1BCFF" stop-opacity="0.92" />
          <stop offset="100%" stop-color="#7C8BFF" stop-opacity="0.35" />
        </linearGradient>

        <!-- 深色雙螢幕背板材質：暗部為主，只留頂緣與內側藍紫邊光 -->
        <linearGradient id="monitorBackDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#151B2D" />
          <stop offset="35%" stop-color="#0C101C" />
          <stop offset="100%" stop-color="#070912" />
        </linearGradient>

        <linearGradient id="monitorRimHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#5D6BFF" stop-opacity="0.18" />
          <stop offset="48%" stop-color="#9DA8FF" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#7B88FF" stop-opacity="0.32" />
        </linearGradient>

        <linearGradient id="monitorInnerEdge" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A5B0FF" stop-opacity="0.92" />
          <stop offset="60%" stop-color="#6F7DFF" stop-opacity="0.48" />
          <stop offset="100%" stop-color="#3B45A8" stop-opacity="0.06" />
        </linearGradient>

        <!-- 螢幕正面微弱溢出到新人肩側與握滑鼠手部的冷光 -->
        <radialGradient id="rookieScreenSpill" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stop-color="#8895FF" stop-opacity="0.22" />
          <stop offset="55%" stop-color="#5666D6" stop-opacity="0.08" />
          <stop offset="100%" stop-color="#07090F" stop-opacity="0" />
        </radialGradient>

        <!-- 桌面反光 -->
        <linearGradient id="deskSurface" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#070A12" />
          <stop offset="58%" stop-color="#0E1322" />
          <stop offset="100%" stop-color="#080B14" />
        </linearGradient>

        <!-- 柔和光暈濾鏡（僅用於長條燈與極細邊緣光） -->
        <filter id="coldStripGlow" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="edgeRimGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- 1. 全暗部辦公室基底 -->
      <rect width="1600" height="900" fill="url(#roomAbyss)" />

      <!-- 遠景深色天花板與牆面結構線 -->
      <polygon points="0,0 1600,0 1600,260 0,210" fill="#060810" />
      <line x1="0" y1="210" x2="1600" y2="260" stroke="#14192A" stroke-width="1.5" />

      <!-- 2. 天花板冷白長條燈（透視排列） -->
      <!-- 主長條燈光束 -->
      <polygon points="690,94 1460,36 1540,420 560,370" fill="url(#ceilingLightBeam)" />
      <!-- 遠處第二條冷白長條燈 -->
      <g filter="url(#coldStripGlow)" opacity="0.72">
        <polygon points="520,148 935,126 942,134 522,155" fill="url(#stripTube)" />
      </g>
      <!-- 前景主要冷白長條燈 -->
      <g filter="url(#coldStripGlow)">
        <polygon points="710,82 1458,28 1466,42 714,94" fill="url(#stripTube)" />
      </g>
      <polygon points="712,86 1460,32 1463,38 714,90" fill="#FAFCFF" />

      <!-- 3. 右側與後方玻璃隔間（冷暗玻璃 + 藍紫邊緣光） -->
      <g>
        <!-- 隔間透視平面 -->
        <polygon points="780,152 1580,82 1580,710 780,615" fill="url(#glassPane)" />
        <!-- 玻璃上極淡的斜向反光 -->
        <polygon points="940,138 1030,130 960,636 870,626" fill="#9AA7E8" opacity="0.035" />
        <polygon points="1245,112 1300,107 1230,668 1175,662" fill="#8B99FF" opacity="0.04" />

        <!-- 隔間金屬立柱 -->
        <line x1="780" y1="152" x2="780" y2="615" stroke="#161C2E" stroke-width="7" />
        <line x1="1045" y1="129" x2="1045" y2="646" stroke="#151B2D" stroke-width="7" />
        <line x1="1318" y1="105" x2="1318" y2="679" stroke="#151B2D" stroke-width="8" />
        <line x1="780" y1="438" x2="1580" y2="462" stroke="#161D31" stroke-width="3" />

        <!-- 藍紫光只落在玻璃隔間邊緣與立柱稜線 -->
        <g filter="url(#edgeRimGlow)">
          <line x1="780" y1="152" x2="1580" y2="82" stroke="url(#glassTopRim)" stroke-width="2.5" />
          <line x1="783" y1="154" x2="783" y2="540" stroke="url(#glassRimEdge)" stroke-width="2" />
          <line x1="1048" y1="131" x2="1048" y2="570" stroke="url(#glassRimEdge)" stroke-width="2" />
          <line x1="1322" y1="107" x2="1322" y2="600" stroke="url(#glassRimEdge)" stroke-width="2.2" />
          <line x1="780" y1="438" x2="1580" y2="462" stroke="#7B89FF" stroke-width="1.2" opacity="0.55" />
        </g>
      </g>

      <!-- 4. 兩側前輩入鏡壓迫剪影（深暗部中僅以微弱輪廓暗示） -->
      <!-- 左側前端前輩（從左側走進的陰影壓迫） -->
      <g opacity="0.88">
        <path
          d="M 485,840 L 505,530 C 510,468 545,436 592,424 L 622,418 L 642,462 L 664,536 L 648,840 Z"
          fill="#070911"
        />
        <ellipse cx="595" cy="368" rx="34" ry="42" fill="#080B14" />
        <!-- 僅於背光肩線落下一道極細冷光 -->
        <path
          d="M 608,332 C 625,346 631,375 620,404 C 638,426 654,475 661,532"
          fill="none"
          stroke="#7A87D8"
          stroke-width="1.6"
          opacity="0.34"
        />
      </g>

      <!-- 右側後端前輩（從右側逼近的陰影壓迫） -->
      <g opacity="0.92">
        <path
          d="M 1345,860 L 1362,482 C 1368,425 1410,395 1468,386 L 1545,392 L 1568,860 Z"
          fill="#060810"
        />
        <ellipse cx="1450" cy="326" rx="39" ry="48" fill="#070912" />
        <!-- 右側前輩面對玻璃隔間的細冷光邊 -->
        <path
          d="M 1420,294 C 1408,320 1409,352 1423,372 C 1396,396 1372,438 1364,494"
          fill="none"
          stroke="#8C99FF"
          stroke-width="1.8"
          opacity="0.42"
        />
      </g>

      <!-- 5. 坐在兩方要求之間的新人主角（雙螢幕之間，手停在滑鼠上） -->
      <ellipse cx="1032" cy="545" rx="220" ry="155" fill="url(#rookieScreenSpill)" />
      <g>
        <!-- 辦公椅暗部背影 -->
        <path
          d="M 946,665 L 962,518 C 966,488 990,472 1028,472 C 1066,472 1090,488 1094,518 L 1108,665 Z"
          fill="#090C16"
          stroke="#192038"
          stroke-width="1.2"
        />
        <!-- 新人頭部與微低下的肩頸線條 -->
        <ellipse cx="1028" cy="436" rx="32" ry="38" fill="#0B0F1C" />
        <!-- 頭頂受上方冷白長條燈照射的極細輪廓光 -->
        <path
          d="M 1002,412 C 1014,395 1044,395 1056,414"
          fill="none"
          stroke="#DCE5FF"
          stroke-width="1.8"
          opacity="0.6"
        />
        <!-- 雙肩與軀幹（坐姿緊繃） -->
        <path
          d="M 942,640 L 955,545 C 960,510 988,492 1028,492 C 1068,492 1096,510 1102,546 L 1114,640 Z"
          fill="#0A0D18"
        />
        <!-- 肩線微弱冷白頂光 -->
        <path
          d="M 962,518 C 982,496 1010,492 1028,492 C 1048,492 1076,498 1094,519"
          fill="none"
          stroke="#C5D2FA"
          stroke-width="1.4"
          opacity="0.4"
        />
      </g>

      <!-- 6. 辦公桌平面與握滑鼠停住的右手剪影 -->
      <polygon points="560,690 1560,670 1600,900 480,900" fill="url(#deskSurface)" />
      <line x1="560" y1="690" x2="1560" y2="670" stroke="#1E253D" stroke-width="1.5" />

      <!-- 主角停在滑鼠上的右手（微弱邊光聚焦於停頓感） -->
      <g>
        <!-- 滑鼠與手部陰影 -->
        <ellipse cx="1078" cy="708" rx="30" ry="11" fill="#04050A" opacity="0.85" />
        <path
          d="M 1030,688 L 1066,693 C 1084,695 1094,700 1095,708 L 1052,709 Z"
          fill="#111626"
        />
        <!-- 滑鼠弧背極細藍紫反光 -->
        <path
          d="M 1066,694 C 1079,694 1090,698 1094,704"
          fill="none"
          stroke="#A0ACFF"
          stroke-width="1.6"
          opacity="0.72"
        />
      </g>

      <!-- 7. 前景深色雙螢幕背板（大面積深暗 + 僅邊緣落藍紫光） -->
      <!-- 左側螢幕背板 -->
      <g>
        <!-- 螢幕支架 -->
        <polygon points="826,650 854,650 860,722 820,722" fill="#090C15" />
        <polygon points="782,718 898,716 906,728 774,730" fill="#0B0F1B" />
        <!-- 螢幕背板本體（深暗） -->
        <polygon
          points="672,456 972,438 972,664 672,676"
          fill="url(#monitorBackDark)"
          stroke="#1A2136"
          stroke-width="1.5"
        />
        <!-- 背板結構凹槽線（低對比暗部細節） -->
        <line x1="696" y1="538" x2="948" y2="526" stroke="#141A2B" stroke-width="1.2" />
        <!-- 藍紫光僅落在頂邊與右側內緣 -->
        <g filter="url(#edgeRimGlow)">
          <line
            x1="672"
            y1="456"
            x2="972"
            y2="438"
            stroke="url(#monitorRimHighlight)"
            stroke-width="2.8"
          />
          <line
            x1="972"
            y1="438"
            x2="972"
            y2="664"
            stroke="url(#monitorInnerEdge)"
            stroke-width="2.4"
          />
        </g>
      </g>

      <!-- 右側螢幕背板（夾住新人視線的另一側） -->
      <g>
        <!-- 螢幕支架 -->
        <polygon points="1248,656 1280,656 1286,736 1242,736" fill="#090C15" />
        <polygon points="1198,732 1330,728 1338,742 1190,745" fill="#0B0F1B" />
        <!-- 螢幕背板本體（深暗） -->
        <polygon
          points="1086,424 1434,400 1434,668 1086,678"
          fill="url(#monitorBackDark)"
          stroke="#1A2136"
          stroke-width="1.5"
        />
        <line x1="1114" y1="528" x2="1408" y2="510" stroke="#141A2B" stroke-width="1.2" />
        <!-- 藍紫光僅落在頂邊與左側內緣（面向新人中縫） -->
        <g filter="url(#edgeRimGlow)">
          <line
            x1="1086"
            y1="424"
            x2="1434"
            y2="400"
            stroke="url(#monitorRimHighlight)"
            stroke-width="3"
          />
          <line
            x1="1086"
            y1="424"
            x2="1086"
            y2="678"
            stroke="url(#monitorInnerEdge)"
            stroke-width="2.6"
          />
        </g>
      </g>

      <!-- 8. 前景深色暗角，保留電影放映級暗部比重 -->
      <rect
        width="1600"
        height="900"
        fill="none"
        stroke="#05070D"
        stroke-width="40"
        opacity="0.65"
      />
    </svg>

    <!-- 穩定文字對比度的漸層遮罩：左側與底部自然壓暗，保留右側明暗構圖 -->
    <div
      class="pointer-events-none absolute inset-0"
      style="background: linear-gradient(90deg, rgba(6,8,15,0.94) 0%, rgba(6,8,15,0.72) 40%, rgba(6,8,15,0.22) 72%, rgba(6,8,15,0.12) 100%), linear-gradient(0deg, rgba(6,8,15,0.92) 0%, rgba(6,8,15,0.44) 38%, rgba(6,8,15,0.08) 72%, transparent 100%)"
    />
  </div>
</template>
