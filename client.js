window.__ModuleLoader__.load({
  id: '@local/dsh-pet-garden',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useRef, useState } = React;

    const NS = 'pet-garden';
    const STORAGE_KEY = 'dsh-pet-garden.v1';

    // ---------------------------------------------------------------------
    // Original artwork. Each character lives in the same 200 x 200 space.
    // __UID__ keeps inline gradient ids unique when a mini preview is mounted.
    // ---------------------------------------------------------------------
    const ART = {
      cat: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" focusable="false" aria-hidden="true">
  <defs>
    <linearGradient id="pgCatBody-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF8EB"/><stop offset="1" stop-color="#FFDFB6"/>
    </linearGradient>
    <linearGradient id="pgCatEar-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F6B67F"/><stop offset="1" stop-color="#FFD4A5"/>
    </linearGradient>
  </defs>
  <ellipse cx="100" cy="181" rx="63" ry="9" fill="#5A3B32" opacity=".13"/>
  <g class="pg-tail-cat" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M135 157 C162 165 181 144 170 123 C164 112 151 115 153 126" stroke="#5A3B32" stroke-width="22"/>
    <path d="M135 157 C162 165 181 144 170 123 C164 112 151 115 153 126" stroke="#F4B47D" stroke-width="13"/>
    <path d="M179 144 C180 133 174 121 168 117 C162 113 154 115 153 124" stroke="#FFF4DF" stroke-width="12.5"/>
  </g>
  <path d="M100 88 C139 88 158 111 155 148 C153 169 133 180 100 180 C67 180 47 169 45 148 C42 111 61 88 100 88Z" fill="url(#pgCatBody-__UID__)" stroke="#5A3B32" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="100" cy="143" rx="35" ry="32" fill="#FFFBF3" opacity=".9"/>
  <ellipse cx="72" cy="171" rx="19" ry="13" fill="#FFF4E1" stroke="#5A3B32" stroke-width="5"/>
  <ellipse cx="128" cy="171" rx="19" ry="13" fill="#FFF4E1" stroke="#5A3B32" stroke-width="5"/>
  <g fill="none" stroke="#C79B82" stroke-width="3" stroke-linecap="round">
    <path d="M65 174v5 M72 175v6 M79 174v5 M121 174v5 M128 175v6 M135 174v5"/>
  </g>
  <g class="pg-ear-cat-l">
    <path d="M46 84 L37 29 C36 22 42 19 48 22 L86 46Z" fill="url(#pgCatEar-__UID__)" stroke="#5A3B32" stroke-width="5" stroke-linejoin="round"/>
    <path d="M49 67 L45 38 L72 52Z" fill="#FFB5C0"/>
  </g>
  <g class="pg-ear-cat-r">
    <path d="M154 84 L163 29 C164 22 158 19 152 22 L114 46Z" fill="url(#pgCatEar-__UID__)" stroke="#5A3B32" stroke-width="5" stroke-linejoin="round"/>
    <path d="M151 67 L155 38 L128 52Z" fill="#FFB5C0"/>
  </g>
  <path d="M100 45 C148 45 173 72 169 107 C165 138 139 152 100 152 C61 152 35 138 31 107 C27 72 52 45 100 45Z" fill="url(#pgCatBody-__UID__)" stroke="#5A3B32" stroke-width="5" stroke-linejoin="round"/>
  <path d="M95 46 Q98 34 105 37 Q110 40 109 47Z" fill="#FFF6E6" stroke="#5A3B32" stroke-width="4" stroke-linejoin="round"/>
  <g fill="none" stroke="#F0A867" stroke-linecap="round">
    <path d="M88 49 Q90 57 89 64" stroke-width="6"/>
    <path d="M100 47 L100 66" stroke-width="7"/>
    <path d="M112 49 Q110 57 111 64" stroke-width="6"/>
  </g>
  <g class="pg-blink">
    <ellipse cx="73" cy="104" rx="8.3" ry="11.5" fill="#402B30"/>
    <circle cx="70.5" cy="100" r="3" fill="#FFFFFF"/>
    <circle cx="76" cy="108" r="1.5" fill="#FFFFFF" opacity=".85"/>
    <ellipse cx="127" cy="104" rx="8.3" ry="11.5" fill="#402B30"/>
    <circle cx="124.5" cy="100" r="3" fill="#FFFFFF"/>
    <circle cx="130" cy="108" r="1.5" fill="#FFFFFF" opacity=".85"/>
  </g>
  <ellipse cx="54" cy="123" rx="11" ry="6.5" fill="#FFA3AE" opacity=".65"/>
  <ellipse cx="146" cy="123" rx="11" ry="6.5" fill="#FFA3AE" opacity=".65"/>
  <g fill="none" stroke="#A77F6C" stroke-width="3" stroke-linecap="round" opacity=".8">
    <path d="M44 113 Q30 106 15 105"/>
    <path d="M44 124 Q29 125 16 131"/>
    <path d="M156 113 Q170 106 185 105"/>
    <path d="M156 124 Q171 125 184 131"/>
  </g>
  <path d="M100 114 C96 114 92 116 93 120 C94 123 100 125 100 125 C100 125 106 123 107 120 C108 116 104 114 100 114Z" fill="#EF8B9D" stroke="#5A3B32" stroke-width="3" stroke-linejoin="round"/>
  <g fill="none" stroke="#5A3B32" stroke-width="3.5" stroke-linecap="round">
    <path d="M100 125 Q96 131 90 127"/>
    <path d="M100 125 Q104 131 110 127"/>
  </g>
  <g fill="none" stroke-linecap="round">
    <path d="M58 143 Q100 167 142 143" stroke="#5A3B32" stroke-width="13"/>
    <path d="M58 143 Q100 167 142 143" stroke="#58BFB4" stroke-width="7"/>
  </g>
  <circle cx="100" cy="158" r="10" fill="#FFD36E" stroke="#5A3B32" stroke-width="4"/>
  <path d="M95 155 Q99 152 103 154" fill="none" stroke="#FFF1BF" stroke-width="2.5" stroke-linecap="round"/>
</svg>`,

      octo: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" focusable="false" aria-hidden="true">
  <defs>
    <linearGradient id="pgOctoHead-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFD4DF"/><stop offset="1" stop-color="#FF8FB0"/>
    </linearGradient>
  </defs>
  <ellipse cx="100" cy="188" rx="72" ry="8" fill="#5C2A47" opacity=".13"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g class="pg-arm pg-arm-a1">
      <path d="M76 134 C46 138 22 155 22 174 C22 190 40 195 51 185 C59 178 54 166 44 168" stroke="#5C2A47" stroke-width="22"/>
      <path d="M76 134 C46 138 22 155 22 174 C22 190 40 195 51 185 C59 178 54 166 44 168" stroke="#FF97B2" stroke-width="13"/>
      <circle cx="32" cy="184" r="3" fill="#FFE4EB" stroke="none"/>
      <circle cx="47" cy="179" r="2.8" fill="#FFE4EB" stroke="none"/>
    </g>
    <g class="pg-arm pg-arm-a2">
      <path d="M84 140 C62 141 42 160 42 178 C42 194 62 196 70 183 C75 175 67 168 60 173" stroke="#5C2A47" stroke-width="22"/>
      <path d="M84 140 C62 141 42 160 42 178 C42 194 62 196 70 183 C75 175 67 168 60 173" stroke="#FFB4C6" stroke-width="13"/>
      <circle cx="54" cy="186" r="2.8" fill="#FFE4EB" stroke="none"/>
    </g>
    <g class="pg-arm pg-arm-a3">
      <path d="M93 145 C81 149 67 167 69 181 C71 196 91 195 96 182 C99 174 91 170 86 175" stroke="#5C2A47" stroke-width="22"/>
      <path d="M93 145 C81 149 67 167 69 181 C71 196 91 195 96 182 C99 174 91 170 86 175" stroke="#FF9DB8" stroke-width="13"/>
      <circle cx="79" cy="187" r="2.8" fill="#FFE4EB" stroke="none"/>
    </g>
    <g class="pg-arm pg-arm-a4">
      <path d="M100 148 C100 158 92 167 92 178 C92 192 107 192 109 180 C110 174 104 171 100 176" stroke="#5C2A47" stroke-width="22"/>
      <path d="M100 148 C100 158 92 167 92 178 C92 192 107 192 109 180 C110 174 104 171 100 176" stroke="#FFC0D0" stroke-width="13"/>
      <circle cx="100" cy="185" r="2.6" fill="#FFE4EB" stroke="none"/>
    </g>
    <g transform="translate(200 0) scale(-1 1)">
      <g class="pg-arm pg-arm-a1" style="animation-delay:-0.8s">
        <path d="M76 134 C46 138 22 155 22 174 C22 190 40 195 51 185 C59 178 54 166 44 168" stroke="#5C2A47" stroke-width="22"/>
        <path d="M76 134 C46 138 22 155 22 174 C22 190 40 195 51 185 C59 178 54 166 44 168" stroke="#FF97B2" stroke-width="13"/>
        <circle cx="32" cy="184" r="3" fill="#FFE4EB" stroke="none"/>
        <circle cx="47" cy="179" r="2.8" fill="#FFE4EB" stroke="none"/>
      </g>
      <g class="pg-arm pg-arm-a2" style="animation-delay:-1.4s">
        <path d="M84 140 C62 141 42 160 42 178 C42 194 62 196 70 183 C75 175 67 168 60 173" stroke="#5C2A47" stroke-width="22"/>
        <path d="M84 140 C62 141 42 160 42 178 C42 194 62 196 70 183 C75 175 67 168 60 173" stroke="#FFB4C6" stroke-width="13"/>
        <circle cx="54" cy="186" r="2.8" fill="#FFE4EB" stroke="none"/>
      </g>
      <g class="pg-arm pg-arm-a3" style="animation-delay:-0.4s">
        <path d="M93 145 C81 149 67 167 69 181 C71 196 91 195 96 182 C99 174 91 170 86 175" stroke="#5C2A47" stroke-width="22"/>
        <path d="M93 145 C81 149 67 167 69 181 C71 196 91 195 96 182 C99 174 91 170 86 175" stroke="#FF9DB8" stroke-width="13"/>
        <circle cx="79" cy="187" r="2.8" fill="#FFE4EB" stroke="none"/>
      </g>
      <g class="pg-arm pg-arm-a4" style="animation-delay:-1.1s">
        <path d="M100 148 C100 158 92 167 92 178 C92 192 107 192 109 180 C110 174 104 171 100 176" stroke="#5C2A47" stroke-width="22"/>
        <path d="M100 148 C100 158 92 167 92 178 C92 192 107 192 109 180 C110 174 104 171 100 176" stroke="#FFC0D0" stroke-width="13"/>
        <circle cx="100" cy="185" r="2.6" fill="#FFE4EB" stroke="none"/>
      </g>
    </g>
  </g>
  <g class="pg-bub-1">
    <circle cx="177" cy="67" r="10" fill="#C8F7FF" fill-opacity=".78" stroke="#5C9CAE" stroke-width="3"/>
    <circle cx="174" cy="64" r="2.5" fill="#FFFFFF" opacity=".9"/>
  </g>
  <g class="pg-bub-2">
    <circle cx="187" cy="93" r="5" fill="#C8F7FF" fill-opacity=".8" stroke="#5C9CAE" stroke-width="2.5"/>
  </g>
  <path d="M100 38 C148 38 174 69 168 109 C163 141 135 152 100 152 C65 152 37 141 32 109 C26 69 52 38 100 38Z" fill="url(#pgOctoHead-__UID__)" stroke="#5C2A47" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="68" cy="68" rx="20" ry="9" transform="rotate(-24 68 68)" fill="#FFFFFF" opacity=".34"/>
  <circle cx="88" cy="56" r="4" fill="#FFFFFF" opacity=".24"/>
  <g class="pg-star-pin" transform="translate(0 0)">
    <path d="M155 56 L158 64 L167 65 L160.5 71 L162.2 80 L155 75.5 L147.8 80 L149.5 71 L143 65 L152 64Z" fill="#FFE18B" stroke="#805526" stroke-width="2.6" stroke-linejoin="round"/>
  </g>
  <g class="pg-blink">
    <ellipse cx="74" cy="101" rx="8.5" ry="11.5" fill="#4A2038"/>
    <circle cx="71.5" cy="97" r="3" fill="#FFFFFF"/>
    <circle cx="77" cy="105" r="1.5" fill="#FFFFFF" opacity=".85"/>
    <ellipse cx="126" cy="101" rx="8.5" ry="11.5" fill="#4A2038"/>
    <circle cx="123.5" cy="97" r="3" fill="#FFFFFF"/>
    <circle cx="129" cy="105" r="1.5" fill="#FFFFFF" opacity=".85"/>
  </g>
  <ellipse cx="55" cy="120" rx="11" ry="6.5" fill="#FF7899" opacity=".48"/>
  <ellipse cx="145" cy="120" rx="11" ry="6.5" fill="#FF7899" opacity=".48"/>
  <path d="M90 116 Q100 129 110 116 Q100 121 90 116Z" fill="#7E2B50" stroke="#5C2A47" stroke-width="3.5" stroke-linejoin="round"/>
  <ellipse cx="100" cy="122" rx="4.5" ry="2.3" fill="#FF9DB9"/>
  <g class="pg-bow">
    <path d="M100 147 C88 136 77 136 76 145 C76 155 90 155 100 149Z" fill="#72DDD5" stroke="#285A60" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100 147 C112 136 123 136 124 145 C124 155 110 155 100 149Z" fill="#72DDD5" stroke="#285A60" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="100" cy="148" r="6" fill="#9BEAE4" stroke="#285A60" stroke-width="3.5"/>
  </g>
</svg>`,

      dino: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" focusable="false" aria-hidden="true">
  <defs>
    <linearGradient id="pgDinoBody-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#C2F5DA"/><stop offset="1" stop-color="#86DDB9"/>
    </linearGradient>
    <linearGradient id="pgDinoHead-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#C7F7DE"/><stop offset="1" stop-color="#96E7C5"/>
    </linearGradient>
  </defs>
  <ellipse cx="100" cy="183" rx="64" ry="9" fill="#1F5046" opacity=".13"/>
  <g class="pg-tail-dino" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M141 160 C174 173 192 149 178 129 C172 120 159 122 160 134" stroke="#1F5046" stroke-width="24"/>
    <path d="M141 160 C174 173 192 149 178 129 C172 120 159 122 160 134" stroke="#91E3C0" stroke-width="14"/>
  </g>
  <path d="M100 91 C141 91 156 117 152 149 C149 171 130 181 100 181 C70 181 51 171 48 149 C44 117 59 91 100 91Z" fill="url(#pgDinoBody-__UID__)" stroke="#1F5046" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="100" cy="147" rx="35" ry="28" fill="#FFF3D2" opacity=".95"/>
  <ellipse cx="74" cy="174" rx="21" ry="13" fill="#9CE7C7" stroke="#1F5046" stroke-width="5"/>
  <ellipse cx="126" cy="174" rx="21" ry="13" fill="#9CE7C7" stroke="#1F5046" stroke-width="5"/>
  <g fill="none" stroke="#5FB99A" stroke-width="3" stroke-linecap="round">
    <path d="M68 175v5 M74 176v6 M80 175v5 M120 175v5 M126 176v6 M132 175v5"/>
  </g>
  <path d="M58 128 C44 124 35 133 41 143 C47 151 62 145 69 136Z" fill="#9FE8C8" stroke="#1F5046" stroke-width="5" stroke-linejoin="round"/>
  <path d="M142 128 C156 124 165 133 159 143 C153 151 138 145 131 136Z" fill="#9FE8C8" stroke="#1F5046" stroke-width="5" stroke-linejoin="round"/>
  <path d="M100 49 C140 49 168 65 168 93 C170 111 163 125 147 132 C136 138 123 140 100 140 C77 140 64 138 53 132 C37 125 30 111 32 93 C32 65 60 49 100 49Z" fill="url(#pgDinoHead-__UID__)" stroke="#1F5046" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="100" cy="117" rx="36" ry="21" fill="#BDF2D7" stroke="#1F5046" stroke-width="5"/>
  <g class="pg-blink">
    <ellipse cx="73" cy="94" rx="8.3" ry="11.5" fill="#173E38"/>
    <circle cx="70.5" cy="90" r="3" fill="#FFFFFF"/>
    <circle cx="76" cy="98" r="1.5" fill="#FFFFFF" opacity=".85"/>
    <ellipse cx="127" cy="94" rx="8.3" ry="11.5" fill="#173E38"/>
    <circle cx="124.5" cy="90" r="3" fill="#FFFFFF"/>
    <circle cx="130" cy="98" r="1.5" fill="#FFFFFF" opacity=".85"/>
  </g>
  <ellipse cx="55" cy="113" rx="11" ry="6.5" fill="#FF9E9E" opacity=".55"/>
  <ellipse cx="145" cy="113" rx="11" ry="6.5" fill="#FF9E9E" opacity=".55"/>
  <ellipse cx="92" cy="108" rx="2.4" ry="1.8" fill="#286956" opacity=".85"/>
  <ellipse cx="108" cy="108" rx="2.4" ry="1.8" fill="#286956" opacity=".85"/>
  <path d="M86 119 Q100 132 114 119" fill="none" stroke="#1F5046" stroke-width="4" stroke-linecap="round"/>
  <path d="M91 126 L94 133 L97 127Z" fill="#FFFDF2" stroke="#1F5046" stroke-width="2.5" stroke-linejoin="round"/>
  <g class="pg-sprout">
    <path d="M101 52 C101 42 104 34 108 28" fill="none" stroke="#2B694C" stroke-width="8" stroke-linecap="round"/>
    <path d="M101 52 C101 42 104 34 108 28" fill="none" stroke="#75CE7E" stroke-width="4" stroke-linecap="round"/>
    <path d="M103 32 C92 32 80 24 78 13 C91 11 102 19 103 32Z" fill="#7AD78D" stroke="#296548" stroke-width="4" stroke-linejoin="round"/>
    <path d="M104 32 C104 19 114 9 129 8 C130 21 119 30 104 32Z" fill="#A4EB98" stroke="#296548" stroke-width="4" stroke-linejoin="round"/>
    <path d="M94 24 Q99 27 102 30 M112 24 Q118 21 122 16" fill="none" stroke="#3F9960" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
  </g>
</svg>`,

      bunny: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" focusable="false" aria-hidden="true">
  <defs>
    <linearGradient id="pgBunnyBody-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EFE5FF"/><stop offset="1" stop-color="#C7AFFF"/>
    </linearGradient>
    <linearGradient id="pgBunnyHead-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F5EDFF"/><stop offset="1" stop-color="#CEB8FF"/>
    </linearGradient>
    <linearGradient id="pgBunnyEar-__UID__" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9C5FF"/><stop offset="1" stop-color="#B89CF5"/>
    </linearGradient>
  </defs>
  <ellipse cx="100" cy="183" rx="64" ry="9" fill="#493569" opacity=".13"/>
  <circle cx="158" cy="149" r="17" fill="#FFF9FF" stroke="#493569" stroke-width="5"/>
  <path d="M150 143 Q158 135 166 143 Q169 153 160 157" fill="none" stroke="#E7D8FF" stroke-width="3" stroke-linecap="round"/>
  <path d="M100 92 C140 92 155 119 152 149 C150 172 131 181 100 181 C69 181 50 172 48 149 C45 119 60 92 100 92Z" fill="url(#pgBunnyBody-__UID__)" stroke="#493569" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="100" cy="148" rx="29" ry="27" fill="#FAF4FF" opacity=".92"/>
  <g transform="rotate(-8 67 174)">
    <ellipse cx="67" cy="174" rx="23" ry="18" fill="#E5D6FF" stroke="#493569" stroke-width="5"/>
    <ellipse cx="67" cy="177" rx="7" ry="10" fill="#F3B4D6" opacity=".75"/>
  </g>
  <g transform="rotate(8 133 174)">
    <ellipse cx="133" cy="174" rx="23" ry="18" fill="#E5D6FF" stroke="#493569" stroke-width="5"/>
    <ellipse cx="133" cy="177" rx="7" ry="10" fill="#F3B4D6" opacity=".75"/>
  </g>
  <path d="M58 130 C45 123 34 132 38 144 C43 154 60 149 67 138Z" fill="#D9C3FF" stroke="#493569" stroke-width="5" stroke-linejoin="round"/>
  <path d="M142 130 C155 123 166 132 162 144 C157 154 140 149 133 138Z" fill="#D9C3FF" stroke="#493569" stroke-width="5" stroke-linejoin="round"/>
  <g class="pg-ear-bunny-l">
    <path d="M72 86 C52 72 41 36 52 18 C63 2 84 16 90 50 C92 63 91 76 88 86Z" fill="url(#pgBunnyEar-__UID__)" stroke="#493569" stroke-width="5" stroke-linejoin="round"/>
    <path d="M72 75 C59 61 52 38 59 26 C67 16 79 32 81 54 C82 64 81 71 79 78Z" fill="#FFC4DD"/>
  </g>
  <g class="pg-ear-bunny-r">
    <path d="M128 86 C148 72 159 36 148 18 C137 2 116 16 110 50 C108 63 109 76 112 86Z" fill="url(#pgBunnyEar-__UID__)" stroke="#493569" stroke-width="5" stroke-linejoin="round"/>
    <path d="M128 75 C141 61 148 38 141 26 C133 16 121 32 119 54 C118 64 119 71 121 78Z" fill="#FFC4DD"/>
  </g>
  <g class="pg-twinkle">
    <path d="M175 68 L178 75 L185 78 L178 81 L175 88 L172 81 L165 78 L172 75Z" fill="#FFE184" opacity=".95"/>
  </g>
  <circle class="pg-twinkle" cx="27" cy="103" r="3.5" fill="#FFE184" opacity=".85" style="animation-delay:-1.2s"/>
  <path d="M100 54 C148 54 171 77 169 103 C165 133 139 145 100 145 C61 145 35 133 31 103 C29 77 52 54 100 54Z" fill="url(#pgBunnyHead-__UID__)" stroke="#493569" stroke-width="5" stroke-linejoin="round"/>
  <g class="pg-star-spark">
    <path d="M100 63 L104.2 72.7 L115 74 L107 81.3 L109 92 L100 86.6 L91 92 L93 81.3 L85 74 L95.8 72.7Z" fill="#FFE184" stroke="#6B5224" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="97" cy="75" r="2" fill="#FFF5C7"/>
  </g>
  <g class="pg-blink">
    <ellipse cx="74" cy="104" rx="8.5" ry="11.5" fill="#3B2C61"/>
    <circle cx="71.5" cy="100" r="3" fill="#FFFFFF"/>
    <circle cx="77" cy="108" r="1.5" fill="#FFFFFF" opacity=".85"/>
    <ellipse cx="126" cy="104" rx="8.5" ry="11.5" fill="#3B2C61"/>
    <circle cx="123.5" cy="100" r="3" fill="#FFFFFF"/>
    <circle cx="129" cy="108" r="1.5" fill="#FFFFFF" opacity=".85"/>
  </g>
  <ellipse cx="54" cy="122" rx="11" ry="6.5" fill="#FF9ED1" opacity=".65"/>
  <ellipse cx="146" cy="122" rx="11" ry="6.5" fill="#FF9ED1" opacity=".65"/>
  <g fill="none" stroke="#998ABD" stroke-width="2.6" stroke-linecap="round" opacity=".8">
    <path d="M48 121 Q34 115 21 114"/>
    <path d="M48 128 Q34 130 22 135"/>
    <path d="M152 121 Q166 115 179 114"/>
    <path d="M152 128 Q166 130 178 135"/>
  </g>
  <path d="M100 114 C95 109 89 113 92 118 C94 121 100 124 100 125 C100 124 106 121 108 118 C111 113 105 109 100 114Z" fill="#FF86B8" stroke="#693A69" stroke-width="2.8" stroke-linejoin="round"/>
  <g fill="none" stroke="#493569" stroke-width="3.5" stroke-linecap="round">
    <path d="M100 125 Q95 131 89 126"/>
    <path d="M100 125 Q105 131 111 126"/>
  </g>
</svg>`,
    };

    const PETS = [
      { id: 'cat', size: 144, position: { x: 0.795, y: 0.225 }, accent: '#C66A31' },
      { id: 'octo', size: 132, position: { x: 0.925, y: 0.455 }, accent: '#C94B7B' },
      { id: 'dino', size: 138, position: { x: 0.79, y: 0.675 }, accent: '#228765' },
      { id: 'bunny', size: 134, position: { x: 0.925, y: 0.775 }, accent: '#7659C7' },
    ];
    const PET_BY_ID = Object.fromEntries(PETS.map((pet) => [pet.id, pet]));
    const LINE_COUNT = 4;

    const TEXT = {
      en: {
        'garden.title': 'Pet garden',
        'garden.open': 'Open Pet garden',
        'garden.close': 'Close Pet garden',
        'garden.reset': 'Bring everyone home',
        'garden.count': '{n} companions are out',
        'garden.empty': 'The garden is quiet. Invite someone back!',
        'garden.help': 'Click to interact · Drag, or use arrow keys when a pet is focused, to move · Right-click a pet to open this garden',
        'garden.toggle': 'Show or hide {name}',
        'pet.hint': '{name}. Click to interact, drag to move, right-click to open Pet garden. When focused, arrow keys also move the pet.',
        'pet.cat.name': 'Mochi the cloud cat',
        'pet.cat.desc': 'Soft apricot-and-cream sun lover',
        'pet.cat.line.0': 'Purr... one more pat, please!',
        'pet.cat.line.1': "Let's take today nice and soft.",
        'pet.cat.line.2': 'Mochi is sending you good vibes!',
        'pet.cat.line.3': 'A little tail wag to shoo worries away.',
        'pet.octo.name': 'Bubbles the peach octopus',
        'pet.octo.desc': 'Bubbly and wiggly, never still',
        'pet.octo.line.0': 'Bloop bloop! A string of tiny bubbles for you!',
        'pet.octo.line.1': 'My tentacles are dancing. See?',
        'pet.octo.line.2': 'How about a pat on my little head?',
        'pet.octo.line.3': 'Peachy energy, bubbling right up!',
        'pet.dino.name': 'Sprout the mint dino',
        'pet.dino.desc': 'Tiny guardian with a leafy sprout',
        'pet.dino.line.0': 'Sprout will guard your desk!',
        'pet.dino.line.1': 'Phew... growing a tiny bit today, too.',
        'pet.dino.line.2': 'Tired? Look at my little head sprout.',
        'pet.dino.line.3': 'Rawr! A very fierce dinosaur, honest.',
        'pet.bunny.name': 'Lulu the moon bunny',
        'pet.bunny.desc': 'A starry-eyed little sweetheart',
        'pet.bunny.line.0': 'Lulu picked a star just for you!',
        'pet.bunny.line.1': 'A little blink, a little luck.',
        'pet.bunny.line.2': 'Sweet dreams, all sparkly and bright.',
        'pet.bunny.line.3': 'Hugs! The moon says it misses you.',
      },
      zh: {
        'garden.title': '桌宠花园',
        'garden.open': '打开桌宠花园',
        'garden.close': '关闭桌宠花园',
        'garden.reset': '让伙伴们回到原位',
        'garden.count': '{n} 位伙伴正在陪伴你',
        'garden.empty': '花园静悄悄的，叫一位伙伴回来吧',
        'garden.help': '点一点互动 · 拖动，或聚焦宠物后按方向键移动 · 右键宠物打开花园',
        'garden.toggle': '显示或隐藏{name}',
        'pet.hint': '{name}：点一下互动，拖动换位置，右键打开桌宠花园；聚焦时可用方向键移动',
        'pet.cat.name': '云朵猫·团子',
        'pet.cat.desc': '软乎乎的橘白团子，爱晒太阳',
        'pet.cat.line.0': '喵～再摸一下嘛！',
        'pet.cat.line.1': '今天也要软乎乎地度过。',
        'pet.cat.line.2': '团子把好心情分给你！',
        'pet.cat.line.3': '尾巴摇一摇，烦恼都走开。',
        'pet.octo.name': '桃子章鱼·啵啵',
        'pet.octo.desc': '会吐泡泡，触手总闲不住',
        'pet.octo.line.0': '啵啵啵～送你一串小泡泡！',
        'pet.octo.line.1': '触手在跳舞，你看到了吗？',
        'pet.octo.line.2': '要不要摸摸我的小脑袋？',
        'pet.octo.line.3': '桃子味的元气，噗地冒出来啦！',
        'pet.dino.name': '薄荷小恐龙·芽芽',
        'pet.dino.desc': '头顶小嫩芽的桌面守护者',
        'pet.dino.line.0': '芽芽会守好你的桌面的！',
        'pet.dino.line.1': '呼——今天也慢慢长大一点点。',
        'pet.dino.line.2': '累了就看看我头顶的小嫩芽吧。',
        'pet.dino.line.3': '嗷呜！其实是超凶的小恐龙哦。',
        'pet.bunny.name': '星月兔·露露',
        'pet.bunny.desc': '抱着星光的治愈系小甜心',
        'pet.bunny.line.0': '露露把星星摘下来送给你！',
        'pet.bunny.line.1': '眨眨眼，好运就会掉下来哦。',
        'pet.bunny.line.2': '今晚也要做个闪闪发光的梦。',
        'pet.bunny.line.3': '抱抱！月亮说它也想你了。',
      },
    };

    // ---------------------------------------------------------------------
    // Styles use host theme tokens for interface chrome; literal colors are
    // reserved for the illustrated pets and their accents.
    // ---------------------------------------------------------------------
    const CSS = `
.pg-pet,.pg-dock,.pg-panel,.pg-panel *,.pg-bubble{box-sizing:border-box}
.pg-pet{position:fixed;z-index:20;display:block;width:var(--pg-size);height:var(--pg-size);margin:0;padding:0;border:0;background:none;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;outline:none;font:inherit;transition:filter .18s ease}
.pg-pet:hover{filter:drop-shadow(0 6px 8px rgba(56,39,70,.13))}
.pg-pet:focus-visible{outline:3px solid var(--dsw-alias-brand-primary);outline-offset:5px;border-radius:32px}
.pg-pet.pg-dragging{cursor:grabbing;z-index:26}
.pg-pet.pg-dragging .pg-motion{animation-play-state:paused}
.pg-pet[data-pet="cat"]{--pg-bob:3.5s;--pg-breath:3.8s;--pg-blink:4.7s;--pg-bob-delay:0s}
.pg-pet[data-pet="octo"]{--pg-bob:3.2s;--pg-breath:3.4s;--pg-blink:4.3s;--pg-bob-delay:-1.1s}
.pg-pet[data-pet="dino"]{--pg-bob:3.8s;--pg-breath:4s;--pg-blink:5s;--pg-bob-delay:-2.2s}
.pg-pet[data-pet="bunny"]{--pg-bob:3.4s;--pg-breath:3.7s;--pg-blink:4.4s;--pg-bob-delay:-1.7s}
.pg-motion{display:block;width:100%;height:100%;pointer-events:none;animation:pg-bob var(--pg-bob,3.6s) ease-in-out var(--pg-bob-delay,0s) infinite}
.pg-motion.pg-react{animation:pg-hop .95s cubic-bezier(.24,.9,.35,1) both}
.pg-art{display:block;width:100%;height:100%;pointer-events:none;transform-origin:50% 92%;transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.pg-pet:hover .pg-art{transform:scale(1.045) rotate(1.5deg)}
.pg-pet.pg-dragging .pg-art{transform:scale(1.07) rotate(-2deg)}
.pg-art svg{display:block;width:100%;height:100%;overflow:visible;transform-origin:50% 91%;animation:pg-breathe var(--pg-breath,3.6s) ease-in-out infinite}
.pg-blink{animation:pg-blink var(--pg-blink,4.7s) ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.pg-tail-cat{animation:pg-tail-wag 2.8s ease-in-out infinite;transform-box:view-box;transform-origin:136px 158px}
.pg-ear-cat-l{animation:pg-ear-twitch 5.6s ease-in-out infinite;transform-box:view-box;transform-origin:64px 58px}
.pg-ear-cat-r{animation:pg-ear-twitch 5.6s ease-in-out -2.3s infinite;transform-box:view-box;transform-origin:136px 58px}
.pg-tail-dino{animation:pg-tail-wag 3.1s ease-in-out -1.1s infinite;transform-box:view-box;transform-origin:144px 160px}
.pg-ear-bunny-l{animation:pg-ear-soft 5.2s ease-in-out infinite;transform-box:view-box;transform-origin:82px 84px}
.pg-ear-bunny-r{animation:pg-ear-soft 5.2s ease-in-out -1.8s infinite;transform-box:view-box;transform-origin:118px 84px}
.pg-star-spark{animation:pg-star-pop 3.1s ease-in-out infinite;transform-box:view-box;transform-origin:100px 78px}
.pg-sprout{animation:pg-sprout-sway 3.3s ease-in-out infinite alternate;transform-box:view-box;transform-origin:102px 53px}
.pg-arm{animation:pg-arm-wiggle 2.6s ease-in-out infinite alternate;transform-box:view-box}
.pg-arm-a1{transform-origin:76px 134px;animation-duration:2.5s}
.pg-arm-a2{transform-origin:84px 140px;animation-duration:2.8s}
.pg-arm-a3{transform-origin:93px 145px;animation-duration:2.4s}
.pg-arm-a4{transform-origin:100px 148px;animation-duration:2.7s}
.pg-bub-1{animation:pg-bub-rise 3.6s ease-in-out infinite;transform-box:fill-box}
.pg-bub-2{animation:pg-bub-rise 4.2s ease-in-out -1.5s infinite;transform-box:fill-box}
.pg-twinkle{animation:pg-twinkle 2.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.pg-bursts{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:visible}
.pg-bursts span{position:absolute;left:50%;top:38%;font-size:calc(var(--pg-size)*.105);font-weight:900;line-height:1;color:var(--pg-accent);opacity:0;animation:pg-burst .98s cubic-bezier(.1,.7,.3,1) var(--delay) both;text-shadow:0 1px 0 rgba(255,255,255,.8)}
.pg-bubble{position:fixed;z-index:34;width:max-content;max-width:min(236px,calc(100vw - 16px));padding:9px 12px 10px;border-radius:16px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 10px 28px rgba(31,24,53,.18);pointer-events:none;font-size:12px;line-height:1.5;text-align:left}
.pg-bubble::after{content:"";position:absolute;left:calc(50% + var(--pg-arrow,0px));bottom:-6px;width:10px;height:10px;background:var(--dsw-alias-bg-overlay);border-right:1px solid var(--dsw-alias-border-l1);border-bottom:1px solid var(--dsw-alias-border-l1);transform:translateX(-50%) rotate(45deg)}
.pg-bubble.pg-below::after{bottom:auto;top:-6px;border:0;border-left:1px solid var(--dsw-alias-border-l1);border-top:1px solid var(--dsw-alias-border-l1)}
.pg-bubble-name{display:flex;align-items:center;gap:5px;margin-bottom:2px;font-size:11px;font-weight:700;letter-spacing:.02em;color:var(--dsw-alias-label-primary)}
.pg-bubble-dot{width:6px;height:6px;border-radius:50%;background:var(--pg-accent);flex:none}
.pg-bubble-line{display:block;font-weight:600;overflow-wrap:anywhere}
.pg-dock{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:35;width:46px;height:46px;padding:0;display:grid;place-items:center;border-radius:16px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-brand-primary);box-shadow:0 8px 22px rgba(35,27,56,.16);cursor:pointer;outline:none;transition:transform .18s ease,box-shadow .18s ease,background-color .18s ease}
.pg-dock:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 11px 26px rgba(35,27,56,.2)}
.pg-dock:active{transform:scale(.95)}
.pg-dock:focus-visible{outline:3px solid var(--dsw-alias-brand-primary);outline-offset:3px}
.pg-dock[aria-expanded="true"]{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);border-color:transparent}
.pg-dock-paw{display:block;width:24px;height:24px;transition:transform .2s ease}
.pg-dock[aria-expanded="true"] .pg-dock-paw{transform:rotate(-16deg) scale(1.06)}
.pg-panel{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:calc(max(18px,env(safe-area-inset-bottom)) + 62px);z-index:40;width:min(316px,calc(100vw - 28px));max-height:calc(100vh - 104px);overflow-y:auto;overscroll-behavior:contain;padding:14px;border-radius:20px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 18px 50px rgba(25,20,45,.22);font-family:inherit;animation:pg-panel-in .18s ease-out both}
.pg-panel:focus{outline:none}
.pg-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:2px 2px 4px}
.pg-title{font-size:15px;font-weight:750;letter-spacing:-.01em;line-height:1.3}
.pg-sub{margin-top:3px;font-size:11.5px;line-height:1.4;color:var(--dsw-alias-label-primary)}
.pg-x{flex:none;width:28px;height:28px;display:grid;place-items:center;padding:0 0 2px;border:0;border-radius:10px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;font:500 21px/1 ui-sans-serif,system-ui,sans-serif;outline:none}
.pg-x:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.pg-x:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
.pg-rows{display:flex;flex-direction:column;gap:2px;margin-top:7px}
.pg-row{display:flex;align-items:center;gap:10px;width:100%;min-height:50px;padding:6px 7px;border:1px solid transparent;border-radius:13px;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;cursor:pointer;outline:none;font:inherit;transition:background-color .16s ease,opacity .16s ease}
.pg-row:hover{background:var(--dsw-alias-bg-layer-2)}
.pg-row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
.pg-mini{flex:none;width:40px;height:40px;display:block;transition:transform .16s ease,opacity .16s ease}
.pg-row:hover .pg-mini{transform:translateY(-2px) rotate(-2deg)}
.pg-row[aria-checked="false"] .pg-mini{opacity:.72;filter:grayscale(.75)}
.pg-mini svg{display:block;width:100%;height:100%;overflow:visible}
.pg-mini *{animation:none!important}
.pg-row-text{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0}
.pg-row-name{font-size:12.5px;font-weight:650;line-height:1.35}
.pg-row-desc{font-size:11px;line-height:1.35;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.pg-switch{position:relative;flex:none;width:34px;height:20px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-label-secondary);transition:background-color .18s ease,border-color .18s ease}
.pg-row[aria-checked="true"] .pg-switch{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}
.pg-knob{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-bg-base);box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .18s ease}
.pg-row[aria-checked="true"] .pg-knob{transform:translateX(14px)}
.pg-help{margin:10px 3px 8px;font-size:11px;line-height:1.45;color:var(--dsw-alias-label-primary)}
.pg-reset{width:100%;height:34px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-weight:600;line-height:1;cursor:pointer;outline:none;transition:background-color .16s ease}
.pg-reset:hover{background:var(--dsw-alias-bg-layer-2)}
.pg-reset:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.pg-sr{position:fixed;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@keyframes pg-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes pg-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(.993,1.022)}}
@keyframes pg-hop{0%{transform:translateY(0) scale(1) rotate(0)}22%{transform:translateY(-17px) scale(1.05,.96) rotate(-3.5deg)}45%{transform:translateY(0) scale(.96,1.05) rotate(2.5deg)}64%{transform:translateY(-7px) scale(1.02,.99) rotate(-1deg)}100%{transform:translateY(0) scale(1) rotate(0)}}
@keyframes pg-blink{0%,40%,44%,100%{transform:scaleY(1)}42%{transform:scaleY(.08)}}
@keyframes pg-tail-wag{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(7deg)}}
@keyframes pg-ear-twitch{0%,84%,100%{transform:rotate(0)}89%{transform:rotate(-4deg)}94%{transform:rotate(2deg)}}
@keyframes pg-ear-soft{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(2deg)}}
@keyframes pg-star-pop{0%,100%{transform:scale(.94) rotate(-4deg)}50%{transform:scale(1.08) rotate(5deg)}}
@keyframes pg-sprout-sway{from{transform:rotate(-3.5deg)}to{transform:rotate(3.5deg)}}
@keyframes pg-arm-wiggle{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes pg-bub-rise{0%,100%{transform:translateY(0);opacity:.88}50%{transform:translateY(-7px);opacity:.48}}
@keyframes pg-twinkle{0%,100%{transform:scale(.75);opacity:.35}50%{transform:scale(1.1);opacity:1}}
@keyframes pg-burst{0%{opacity:0;transform:translate(0,0) scale(.3) rotate(0deg)}18%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.05) rotate(var(--rot))}}
@keyframes pg-panel-in{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
@media (prefers-reduced-motion:reduce){
  .pg-motion,.pg-motion.pg-react,.pg-art svg,.pg-art svg *,.pg-bursts span,.pg-panel{animation:none!important}
  .pg-pet,.pg-art,.pg-dock,.pg-mini,.pg-panel .pg-knob{transition:none!important}
}
`;

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function format(template, values) {
      let out = template;
      for (const [key, value] of Object.entries(values)) {
        out = out.replaceAll(`{${key}}`, String(value));
      }
      return out;
    }

    function makeArt(id, uid) {
      return ART[id].replaceAll('__UID__', uid);
    }

    function petSize(pet, viewportWidth) {
      return Math.min(pet.size, Math.max(76, viewportWidth * 0.26));
    }

    function petCenter(pet, stored, viewport) {
      const size = petSize(pet, viewport.w);
      const half = size / 2;
      const saved = stored[pet.id] || pet.position;
      const minX = Math.min(half + 6, viewport.w / 2);
      const maxX = Math.max(viewport.w - half - 6, viewport.w / 2);
      const minY = Math.min(half + 6, viewport.h / 2);
      const maxY = Math.max(viewport.h - half - 6, viewport.h / 2);
      return {
        size,
        cx: clamp(saved.x * viewport.w, minX, maxX),
        cy: clamp(saved.y * viewport.h, minY, maxY),
      };
    }

    function loadSaved() {
      const empty = { visible: {}, positions: {} };
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return empty;
        const data = JSON.parse(raw);
        if (!data || data.version !== 1) return empty;
        if (data.visible && typeof data.visible === 'object') {
          for (const pet of PETS) {
            if (typeof data.visible[pet.id] === 'boolean') empty.visible[pet.id] = data.visible[pet.id];
          }
        }
        if (data.positions && typeof data.positions === 'object') {
          for (const pet of PETS) {
            const pos = data.positions[pet.id];
            if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) {
              empty.positions[pet.id] = { x: clamp(pos.x, 0.02, 0.98), y: clamp(pos.y, 0.02, 0.98) };
            }
          }
        }
      } catch {
        // Private browsing or a damaged value: fall back to defaults.
      }
      return empty;
    }

    function saveState(visible, positions) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, visible, positions }));
      } catch {
        // The garden still works when storage is unavailable; it just forgets.
      }
    }

    function DockPaw() {
      return h('svg', {
        className: 'pg-dock-paw', viewBox: '0 0 36 36', focusable: 'false', 'aria-hidden': true,
      },
      h('path', { d: 'M18 16.6c-6.6 0-10.4 4.1-9.4 9.2.8 4.2 4.2 5.6 9.4 3.6 5.2 2 8.6.6 9.4-3.6 1-5.1-2.8-9.2-9.4-9.2Z', fill: 'currentColor' }),
      h('ellipse', { cx: 8.1, cy: 13.3, rx: 3.6, ry: 4.7, transform: 'rotate(-22 8.1 13.3)', fill: 'currentColor' }),
      h('ellipse', { cx: 14.1, cy: 8.6, rx: 3.7, ry: 4.8, transform: 'rotate(-7 14.1 8.6)', fill: 'currentColor' }),
      h('ellipse', { cx: 21.9, cy: 8.6, rx: 3.7, ry: 4.8, transform: 'rotate(7 21.9 8.6)', fill: 'currentColor' }),
      h('ellipse', { cx: 27.9, cy: 13.3, rx: 3.6, ry: 4.7, transform: 'rotate(22 27.9 13.3)', fill: 'currentColor' }));
    }

    function PetGarden(props) {
      const locale = props.locale;
      const [, setLocaleRevision] = useState(0);
      const [viewport, setViewport] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
      const [initial] = useState(loadSaved);
      const [positions, setPositions] = useState(initial.positions);
      const [visible, setVisible] = useState(() => {
        const next = {};
        for (const pet of PETS) next[pet.id] = initial.visible[pet.id] !== false;
        return next;
      });
      const [open, setOpen] = useState(false);
      const [dragging, setDragging] = useState(null);
      const [reactions, setReactions] = useState({});
      const [announcement, setAnnouncement] = useState('');
      const dragRef = useRef(null);
      const ignoreClickRef = useRef(false);
      const timersRef = useRef(new Map());
      const lineCursorRef = useRef({});
      const seqRef = useRef(0);
      const dockRef = useRef(null);
      const panelRef = useRef(null);
      const previousFocusRef = useRef(null);
      const panelId = React.useId();

      useEffect(() => locale.subscribe(() => setLocaleRevision((n) => n + 1)), [locale]);
      useEffect(() => {
        const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, []);
      useEffect(() => {
        saveState(visible, positions);
      }, [visible, positions]);
      useEffect(() => () => {
        for (const timer of timersRef.current.values()) window.clearTimeout(timer);
        timersRef.current.clear();
      }, []);
      useEffect(() => {
        if (!open) return undefined;
        previousFocusRef.current = document.activeElement;
        panelRef.current?.focus({ preventScroll: true });
        const onOutsidePointer = (event) => {
          const target = event.target;
          if (target && typeof target.closest === 'function' && target.closest('[data-pet-garden-ui]')) return;
          setOpen(false);
        };
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          setOpen(false);
          const previous = previousFocusRef.current;
          if (previous && typeof previous.focus === 'function') previous.focus({ preventScroll: true });
        };
        document.addEventListener('pointerdown', onOutsidePointer, true);
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('pointerdown', onOutsidePointer, true);
          document.removeEventListener('keydown', onKey, true);
        };
      }, [open]);

      const t = locale.bind(NS);
      const nameOf = (pet) => t(`pet.${pet.id}.name`);
      const count = PETS.filter((pet) => visible[pet.id]).length;

      const clearReaction = (id) => {
        const timer = timersRef.current.get(id);
        if (timer !== undefined) {
          window.clearTimeout(timer);
          timersRef.current.delete(id);
        }
        setReactions((previous) => {
          if (!previous[id]) return previous;
          const next = { ...previous };
          delete next[id];
          return next;
        });
      };

      const react = (pet) => {
        const cursor = lineCursorRef.current[pet.id] || 0;
        const line = cursor % LINE_COUNT;
        lineCursorRef.current[pet.id] = (cursor + 1) % LINE_COUNT;
        const seq = ++seqRef.current;
        setReactions((previous) => ({ ...previous, [pet.id]: { seq, line } }));
        setAnnouncement(`${nameOf(pet)}: ${t(`pet.${pet.id}.line.${line}`)}`);
        const oldTimer = timersRef.current.get(pet.id);
        if (oldTimer !== undefined) window.clearTimeout(oldTimer);
        const timer = window.setTimeout(() => {
          timersRef.current.delete(pet.id);
          setReactions((previous) => {
            if (!previous[pet.id] || previous[pet.id].seq !== seq) return previous;
            const next = { ...previous };
            delete next[pet.id];
            return next;
          });
        }, 3000);
        timersRef.current.set(pet.id, timer);
      };

      const togglePet = (pet) => {
        const nextVisible = !visible[pet.id];
        setVisible((previous) => ({ ...previous, [pet.id]: nextVisible }));
        if (!nextVisible) clearReaction(pet.id);
      };

      const onPointerDown = (event, pet) => {
        if (event.button !== 0) return;
        const center = petCenter(pet, positions, viewport);
        dragRef.current = {
          id: pet.id,
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originX: center.cx,
          originY: center.cy,
          moved: false,
        };
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is an enhancement; basic clicks still work without it.
        }
      };

      const onPointerMove = (event, pet) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== pet.id || drag.pointerId !== event.pointerId) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          setDragging(pet.id);
        }
        if (!drag.moved) return;
        const half = petSize(pet, viewport.w) / 2;
        const minX = Math.min(half + 6, viewport.w / 2);
        const maxX = Math.max(viewport.w - half - 6, viewport.w / 2);
        const minY = Math.min(half + 6, viewport.h / 2);
        const maxY = Math.max(viewport.h - half - 6, viewport.h / 2);
        const x = clamp(drag.originX + dx, minX, maxX) / viewport.w;
        const y = clamp(drag.originY + dy, minY, maxY) / viewport.h;
        setPositions((previous) => ({ ...previous, [pet.id]: { x, y } }));
      };

      const finishPointer = (event, pet, cancelled) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== pet.id || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        try {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        } catch {
          // Ignore an already-released capture.
        }
        if (drag.moved) {
          setDragging(null);
          if (!cancelled) ignoreClickRef.current = true;
        }
      };

      const onPetClick = (pet) => {
        if (ignoreClickRef.current) {
          ignoreClickRef.current = false;
          return;
        }
        react(pet);
      };

      const renderPet = (pet) => {
        const center = petCenter(pet, positions, viewport);
        const size = center.size;
        const reaction = reactions[pet.id];
        const name = nameOf(pet);
        const burstGlyphs = ['♥', '✦', '♥', '✧', '♥'];
        const burst = reaction
          ? h('span', { className: 'pg-bursts', 'aria-hidden': true },
            burstGlyphs.map((glyph, i) => h('span', {
              key: i,
              style: {
                '--dx': `${(i - 2) * 19 + (pet.id.length % 2 ? 4 : 0)}px`,
                '--dy': `${-32 - (i % 2) * 19}px`,
                '--rot': `${(i - 2) * 18}deg`,
                '--delay': `${i * 55}ms`,
              },
            }, glyph)))
          : null;
        return h('button', {
          key: pet.id,
          type: 'button',
          className: `pg-pet${dragging === pet.id ? ' pg-dragging' : ''}`,
          'data-pet': pet.id,
          'data-pet-garden-ui': '',
          'aria-label': format(t('pet.hint'), { name }),
          'aria-haspopup': 'dialog',
          'aria-expanded': open ? 'true' : 'false',
          'aria-controls': open ? panelId : undefined,
          title: format(t('pet.hint'), { name }),
          style: {
            left: `${center.cx - size / 2}px`,
            top: `${center.cy - size / 2}px`,
            '--pg-size': `${size}px`,
            '--pg-accent': pet.accent,
          },
          onClick: () => onPetClick(pet),
          onPointerDown: (event) => onPointerDown(event, pet),
          onPointerMove: (event) => onPointerMove(event, pet),
          onPointerUp: (event) => finishPointer(event, pet, false),
          onPointerCancel: (event) => finishPointer(event, pet, true),
          onContextMenu: (event) => {
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            setOpen(true);
          },
          onKeyDown: (event) => {
            if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
              event.preventDefault();
              setOpen(true);
              return;
            }
            const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
            if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
            event.preventDefault();
            const half = size / 2;
            const step = event.shiftKey ? 32 : 12;
            const minX = Math.min(half + 6, viewport.w / 2);
            const maxX = Math.max(viewport.w - half - 6, viewport.w / 2);
            const minY = Math.min(half + 6, viewport.h / 2);
            const maxY = Math.max(viewport.h - half - 6, viewport.h / 2);
            const x = clamp(center.cx + direction[0] * step, minX, maxX) / viewport.w;
            const y = clamp(center.cy + direction[1] * step, minY, maxY) / viewport.h;
            setPositions((previous) => ({ ...previous, [pet.id]: { x, y } }));
          },
        },
        h('span', { className: 'pg-motion' + (reaction ? ' pg-react' : ''), key: reaction ? `r${reaction.seq}` : 'calm' },
          h('span', { className: 'pg-art', dangerouslySetInnerHTML: { __html: makeArt(pet.id, `full${pet.id}`) } })),
        burst);
      };

      const bubbles = PETS.map((pet) => {
        const reaction = reactions[pet.id];
        if (!reaction || !visible[pet.id]) return null;
        const center = petCenter(pet, positions, viewport);
        const half = center.size / 2;
        const below = center.cy - half < 88;
        const margin = Math.min(118, viewport.w / 2);
        const left = clamp(center.cx, margin, Math.max(margin, viewport.w - margin));
        return h('div', {
          key: `bubble-${pet.id}`,
          className: 'pg-bubble' + (below ? ' pg-below' : ''),
          'data-pet-garden-ui': '',
          style: {
            left: `${left}px`,
            top: `${below ? center.cy + half + 8 : center.cy - half - 8}px`,
            transform: below ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
            '--pg-accent': pet.accent,
            '--pg-arrow': `${clamp(center.cx - left, -72, 72)}px`,
          },
        },
        h('span', { className: 'pg-bubble-name' },
          h('span', { className: 'pg-bubble-dot', 'aria-hidden': true }),
          nameOf(pet)),
        h('span', { className: 'pg-bubble-line' }, t(`pet.${pet.id}.line.${reaction.line}`)));
      });

      const panel = open
        ? h('aside', {
          id: panelId,
          ref: panelRef,
          className: 'pg-panel',
          role: 'dialog',
          tabIndex: -1,
          'aria-label': t('garden.title'),
          'data-pet-garden-ui': '',
        },
        h('div', { className: 'pg-head' },
          h('div', null,
            h('div', { className: 'pg-title' }, t('garden.title')),
            h('div', { className: 'pg-sub' }, count > 0 ? format(t('garden.count'), { n: count }) : t('garden.empty'))),
          h('button', {
            type: 'button',
            className: 'pg-x',
            'aria-label': t('garden.close'),
            title: t('garden.close'),
            onClick: () => {
              setOpen(false);
              const previous = previousFocusRef.current;
              if (previous && typeof previous.focus === 'function') previous.focus({ preventScroll: true });
            },
          }, h('span', { 'aria-hidden': true }, '×'))),
        h('div', { className: 'pg-rows' },
          PETS.map((pet) => h('button', {
            key: pet.id,
            type: 'button',
            className: 'pg-row',
            role: 'switch',
            'aria-checked': visible[pet.id] ? 'true' : 'false',
            'aria-label': format(t('garden.toggle'), { name: nameOf(pet) }),
            onClick: () => togglePet(pet),
          },
          h('span', {
            className: 'pg-mini',
            'aria-hidden': true,
            dangerouslySetInnerHTML: { __html: makeArt(pet.id, `mini${pet.id}`) },
          }),
          h('span', { className: 'pg-row-text' },
            h('span', { className: 'pg-row-name' }, nameOf(pet)),
            h('span', { className: 'pg-row-desc' }, t(`pet.${pet.id}.desc`))),
          h('span', { className: 'pg-switch', 'aria-hidden': true }, h('span', { className: 'pg-knob' }))))),
        h('div', { className: 'pg-help' }, t('garden.help')),
        h('button', {
          type: 'button',
          className: 'pg-reset',
          onClick: () => setPositions({}),
        }, t('garden.reset')))
        : null;

      return h(React.Fragment, null,
        h('style', { key: 'styles' }, CSS),
        PETS.filter((pet) => visible[pet.id]).map(renderPet),
        h('button', {
          key: 'dock',
          ref: dockRef,
          type: 'button',
          className: 'pg-dock',
          'data-pet-garden-ui': '',
          'aria-label': t('garden.open'),
          'aria-expanded': open ? 'true' : 'false',
          'aria-controls': open ? panelId : undefined,
          title: open ? t('garden.close') : t('garden.open'),
          onClick: () => setOpen((value) => !value),
        }, h(DockPaw)),
        panel,
        bubbles,
        h('div', { key: 'live', className: 'pg-sr', 'aria-live': 'polite', 'aria-atomic': 'true' }, announcement));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const disposers = Object.entries(TEXT).map(([id, dict]) => ctx.locale.register(NS, id, dict));
          return () => {
            for (const dispose of disposers) dispose();
          };
        }, 'pet-garden: locale');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'pet-garden',
          order: 1100,
        }, () => h(PetGarden, { locale: ctx.locale })));
      },
    };
  },
});
