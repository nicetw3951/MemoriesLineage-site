// 二服（新服）專屬資料覆寫
// 未在此檔案覆寫的頁籤索引，將自動沿用 data.js 中（以一服為基底並插入副職業系統）的 DATA_SERVER_2 預設內容。
// 註：二服於索引 4 插入副職業系統後，索引 5 起順延 1 格：
//   0: 更新內容 | 1: 遊戲設定 | 2: 特色介紹 | 3: 職業介紹 | 4: 副職業系統
//   5: 地圖介紹 | 6: 武器介紹 | 7: 防具介紹 | 8: 飾品介紹 | 9: 道具介紹
//  10: 變身卡介紹 | 11: 娃娃介紹 | 12: 下載專區 | 13: 贊助相關 | 14: 推廣相關
//  15: 遊戲內容Q&A | 16: 疑難雜症

// 0: 更新內容
DATA_SERVER_2[0] = `
  <button class="download-btn-orange" onclick="window.open('diff_s1s2.html', '_blank')">舊服與新服差異</button><br>
  <span class="h2-blue">12/12 17:00 新服開幕，舊服仍會繼續營運</span><br><br>
  <span class="h2-red">《 公告 》點擊查看</span><br>
  <button class="download-btn" onclick="openBountySheriffDesc()">※江湖懸賞活動※</button>
  <button class="download-btn" onclick="openBossSkillDesc()">※BOSS多重施法說明※</button>
  <button class="download-btn" disabled style="text-decoration: line-through; opacity: 0.55; cursor: not-allowed;">※周六八點奇岩攻城戰※</button>
  <button class="download-btn" disabled style="text-decoration: line-through; opacity: 0.55; cursor: not-allowed;">※每日九點大逃殺※</button>
  <button class="download-btn" disabled style="text-decoration: line-through; opacity: 0.55; cursor: not-allowed;">※每日九點二十分學院戰場※</button>
  <button class="download-btn" onclick="open9clock40event()">※每日九點三十分寶藏地宮※</button>
  <button class="download-btn" onclick="open10clockevent()">※每日十點無限大賽※</button>
  <button class="download-btn" onclick="openClanComeInS2()">※AT團申請※</button><BR><BR>

  <span class="h2-red">《 新服衝等活動進行中 》</span><br>
  <span class="data-block">
    <span style="text-decoration: line-through;"><strong>全服 LV99 獎勵</strong>｜全服最先達到 LV99 的 10 名玩家，每人可獲得 <strong>1,000 元寶(直接發放在背包內)</strong>。</span><br>
    <strong>各職業 LV90 獎勵</strong>｜各職業最先達到 LV90 的 5 名玩家，每人可獲得 <strong>500 元寶(直接發放在背包內)</strong>。<br>
    <strong>LV90 剩餘名額職業</strong>：王族、騎士、<span style="text-decoration: line-through; opacity: 0.6;">妖精(已滿)</span>、<span style="text-decoration: line-through; opacity: 0.6;">法師(已滿)</span>、<span style="text-decoration: line-through; opacity: 0.6;">黑妖(已滿)</span>、<span style="text-decoration: line-through; opacity: 0.6;">龍騎士(已滿)</span>、幻術師<br>
  </span><br>
  <span class="h2-red">《 聖誕活動進行中 》</span><br>
  <span class="data-block">活動期間12/24到01/17，於01/18重啟後回收聖誕襪與聖誕金幣<BR>
  傳送師新地圖邪惡聖誕村，每日可擊殺200隻邪惡聖誕老人<BR>
  擊殺可獲取聖誕金幣，於主城聖誕商店鋪購買物品<BR>
  地圖內每死亡100隻邪惡聖誕老人，會召喚出巨大聖誕麋鹿<BR>
  可使用隊伍穿雲箭召喚隊友前往擊殺<BR>
  購買元寶商人的紅色聖誕襪，攜帶擊殺邪惡聖誕老人<BR>
  會自動轉換成聖誕金幣</span><br>
  <br>
  <span class="h2-blue">★★ 2027/01/01 更新內容 ★★</span><br>
  <span class="data-block">騎士天賦狂暴致命，新增對應使用道具：狂化血誓，開啟時當前血量最高壓制在50%，可至消耗品商人購買<BR>
  新增綁定道具可儲存至角色專屬倉庫<BR>
  </span><BR>
  <span class="h2-blue">★★ 2026/12/31 更新內容 ★★</span><br>
  <span class="data-block">修正技能CD時間的準確性，部分技能CD微調同步於客戶端轉圈時鐘<BR>
  元寶商人與懷舊幣商人新增賞金地宮鑰匙，每日可進入一次限時1小時，怪物弱小擊殺可獲取金幣<BR>
  變身卡與娃娃合成成功率與保底次數敘述錯誤修正<BR>
  </span><BR>
  <span class="h2-blue">★★ 2026/12/24 更新內容 ★★</span><br>
  <span class="data-block">聖誕活動開跑，詳細說明請看上方<BR>
  </span><BR>
    <span class="h2-blue">★★ 2026/12/23 更新內容 ★★</span><br>
  <span class="data-block">修正紫色變身卡-宮本武藏異常問題<BR>
  新增LHZ輔助程式可使用 技能/MT=目標名 來對目標施放法術，指令可在定時頁面看說明<BR>
  </span><BR>
  <span class="h2-blue">★★ 2026/12/22 更新內容 ★★</span><br>
  <span class="data-block">副職業學習卷軸、隨身傳送書調整可以轉移<BR>
  修正批量製作娃娃文字顯示錯誤問題<BR>
  </span><BR>
          <span class="h2-blue">★★ 2026/12/21 更新內容 ★★</span><br>
  <span class="data-block">開放測試道具-高寵系統，道具期限為1天，主人與高寵都要購買才可啟用，高寵啟用時會消耗掛機時數<BR>
  主城新增掉寶公佈欄<BR>
  優化交易檢查為各自背包上限</span><BR>
  <br>
        <span class="h2-blue">★★ 2026/12/20 更新內容 ★★</span><br>
  <span class="data-block">修正隨身傳送書無法傳送問題</span><BR>
  <br>
      <span class="h2-blue">★★ 2026/12/19 更新內容 ★★</span><br>
  <span class="data-block">新增贊助方案，詳細可至贊助相關查看<br>
  修正登入器更換角色會無法呼叫出來的問題</span><BR>
  <br>

    <span class="h2-blue">★★ 2026/12/14 更新內容 ★★</span><br>
  <span class="data-block">修正綠色變身卡：葉小釵人物造型</span><br>
    <span class="data-block">修正陸米爾製作王族技能名稱顯示錯誤</span><br>
    <span class="data-block">修正LHZ輔助程式異常，請玩家至下載專區更新登入器補丁v5</span><br>
  <br>
  <span class="h2-blue">★★ 2026/12/13 更新內容 ★★</span><br>
  <span class="data-block">開放FB推廣可獲取推廣禮盒，詳細可至推廣相關查看</span><br>
  <br>
  <span class="h2-blue">★★ 2026/12/12 更新內容 ★★</span><br>
  <span class="data-block">請玩家務必到下載專區下載新服補丁，以獲得最佳遊戲體驗</span><br>
  <br>
  <span class="h2-blue">★★ 新服更新內容 ★★</span><br>
  <span class="data-block">正式開服日期：2026年12月12日<br>
  事前開服推廣禮包開跑，詳細請至推廣相關查看<br>
  載點已開放，請至下載專區查看<br>
  許多活動與道具依玩家進度陸續開放，道具、裝備與舊服大致相同，唯計算公式重新調整，可查看上方與舊服差異說明。<BR>
  略為增加效益差的地圖怪物的金幣量，提升部分地圖的掛機效益<BR>
  修正殷海薩經驗累積功能，離線或待在安全區域，可累積經驗2倍效果，8小時左右可累積100%滿額<BR>
  副職業經驗點，由等級經驗值轉換，轉生越高，副職業經驗點轉換越多，抽取藥劑金幣商店即可購買<BR>
  抽取藥劑99等才可使用，0~9轉抽取不會調級，10轉後每次會抽取至95等，可額外獲取副職業經驗點<BR>
  陸續新增中...<BR>
  </span>
`;

// 2: 特色介紹
DATA_SERVER_2[2] = `<details style="cursor: pointer;">
    <summary style="list-style: none; text-align: left; outline: none;"><span class="h2-red">
      ▼ 修仙系統-點擊收合/展開</span>
    </summary>
    <span class="data-block">
      <div style="overflow-x: auto; margin-top: 15px; border: 2px solid #666; max-height: 600px;">
        <table style="width: 100%; border-collapse: collapse; color: #fff; background: rgba(0,0,0,0.85); font-size: 16px; text-align: left; white-space: nowrap;">
          <thead style="position: sticky; top: 0; background: #222; z-index: 1;">
            <tr style="background: #222; color: #ffffff;">
              <th style="padding: 10px 15px; border: 1px solid #555;">階級</th>
              <th style="padding: 10px 15px; border: 1px solid #555;">歷練範圍</th>
              <th style="padding: 10px 15px; border: 1px solid #555;">HP / MP</th>
              <th style="padding: 10px 15px; border: 1px solid #555;">近、遠傷害、魔攻/近、遠命中</th>
              <th style="padding: 10px 15px; border: 1px solid #555;">全能力</th>
              <th style="padding: 10px 15px; border: 1px solid #555;">魔防</th>
              <th style="padding: 10px 15px; border: 1px solid #555;">減傷(物/魔)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[凡人]</td><td style="padding:8px 15px; border:1px solid #444;">0 - 8千</td><td style="padding:8px 15px; border:1px solid #444;">50 / 50</td><td style="padding:8px 15px; border:1px solid #444;">1 / 0</td><td style="padding:8px 15px; border:1px solid #444;">1</td><td style="padding:8px 15px; border:1px solid #444;">1</td><td style="padding:8px 15px; border:1px solid #444;">1 / 1</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[武者]</td><td style="padding:8px 15px; border:1px solid #444;">8千 - 1.6萬</td><td style="padding:8px 15px; border:1px solid #444;">70 / 70</td><td style="padding:8px 15px; border:1px solid #444;">1 / 1</td><td style="padding:8px 15px; border:1px solid #444;">1</td><td style="padding:8px 15px; border:1px solid #444;">2</td><td style="padding:8px 15px; border:1px solid #444;">2 / 2</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[武師]</td><td style="padding:8px 15px; border:1px solid #444;">1.6萬 - 3.2萬</td><td style="padding:8px 15px; border:1px solid #444;">80 / 80</td><td style="padding:8px 15px; border:1px solid #444;">2 / 1</td><td style="padding:8px 15px; border:1px solid #444;">1</td><td style="padding:8px 15px; border:1px solid #444;">3</td><td style="padding:8px 15px; border:1px solid #444;">2 / 3</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[宗師]</td><td style="padding:8px 15px; border:1px solid #444;">3.2萬 - 6.4萬</td><td style="padding:8px 15px; border:1px solid #444;">100 / 100</td><td style="padding:8px 15px; border:1px solid #444;">2 / 2</td><td style="padding:8px 15px; border:1px solid #444;">2</td><td style="padding:8px 15px; border:1px solid #444;">4</td><td style="padding:8px 15px; border:1px solid #444;">3 / 4</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[煉氣]</td><td style="padding:8px 15px; border:1px solid #444;">6.4萬 - 12.8萬</td><td style="padding:8px 15px; border:1px solid #444;">150 / 125</td><td style="padding:8px 15px; border:1px solid #444;">3 / 2</td><td style="padding:8px 15px; border:1px solid #444;">2</td><td style="padding:8px 15px; border:1px solid #444;">5</td><td style="padding:8px 15px; border:1px solid #444;">3 / 5</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[築基]</td><td style="padding:8px 15px; border:1px solid #444;">12.8萬 - 25.6萬</td><td style="padding:8px 15px; border:1px solid #444;">180 / 150</td><td style="padding:8px 15px; border:1px solid #444;">3 / 3</td><td style="padding:8px 15px; border:1px solid #444;">2</td><td style="padding:8px 15px; border:1px solid #444;">6</td><td style="padding:8px 15px; border:1px solid #444;">4 / 6</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[結丹]</td><td style="padding:8px 15px; border:1px solid #444;">25.6萬 - 51.2萬</td><td style="padding:8px 15px; border:1px solid #444;">250 / 175</td><td style="padding:8px 15px; border:1px solid #444;">4 / 3</td><td style="padding:8px 15px; border:1px solid #444;">3</td><td style="padding:8px 15px; border:1px solid #444;">7</td><td style="padding:8px 15px; border:1px solid #444;">5 / 7</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[元嬰]</td><td style="padding:8px 15px; border:1px solid #444;">51.2萬 - 100萬</td><td style="padding:8px 15px; border:1px solid #444;">300 / 200</td><td style="padding:8px 15px; border:1px solid #444;">5 / 4</td><td style="padding:8px 15px; border:1px solid #444;">3</td><td style="padding:8px 15px; border:1px solid #444;">8</td><td style="padding:8px 15px; border:1px solid #444;">6 / 8</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[化神]</td><td style="padding:8px 15px; border:1px solid #444;">100萬 - 150萬</td><td style="padding:8px 15px; border:1px solid #444;">400 / 250</td><td style="padding:8px 15px; border:1px solid #444;">6 / 4</td><td style="padding:8px 15px; border:1px solid #444;">3</td><td style="padding:8px 15px; border:1px solid #444;">9</td><td style="padding:8px 15px; border:1px solid #444;">7 / 9</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[煉虛]</td><td style="padding:8px 15px; border:1px solid #444;">150萬 - 200萬</td><td style="padding:8px 15px; border:1px solid #444;">500 / 300</td><td style="padding:8px 15px; border:1px solid #444;">7 / 5</td><td style="padding:8px 15px; border:1px solid #444;">4</td><td style="padding:8px 15px; border:1px solid #444;">10</td><td style="padding:8px 15px; border:1px solid #444;">8 / 10</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[合體]</td><td style="padding:8px 15px; border:1px solid #444;">200萬 - 250萬</td><td style="padding:8px 15px; border:1px solid #444;">600 / 350</td><td style="padding:8px 15px; border:1px solid #444;">8 / 5</td><td style="padding:8px 15px; border:1px solid #444;">4</td><td style="padding:8px 15px; border:1px solid #444;">11</td><td style="padding:8px 15px; border:1px solid #444;">9 / 12</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[大乘]</td><td style="padding:8px 15px; border:1px solid #444;">250萬 - 300萬</td><td style="padding:8px 15px; border:1px solid #444;">700 / 400</td><td style="padding:8px 15px; border:1px solid #444;">9 / 6</td><td style="padding:8px 15px; border:1px solid #444;">5</td><td style="padding:8px 15px; border:1px solid #444;">12</td><td style="padding:8px 15px; border:1px solid #444;">10 / 14</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[渡劫]</td><td style="padding:8px 15px; border:1px solid #444;">300萬 - 400萬</td><td style="padding:8px 15px; border:1px solid #444;">800 / 450</td><td style="padding:8px 15px; border:1px solid #444;">10 / 6</td><td style="padding:8px 15px; border:1px solid #444;">5</td><td style="padding:8px 15px; border:1px solid #444;">13</td><td style="padding:8px 15px; border:1px solid #444;">11 / 16</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[真仙]</td><td style="padding:8px 15px; border:1px solid #444;">400萬 - 600萬</td><td style="padding:8px 15px; border:1px solid #444;">1000 / 550</td><td style="padding:8px 15px; border:1px solid #444;">11 / 7</td><td style="padding:8px 15px; border:1px solid #444;">6</td><td style="padding:8px 15px; border:1px solid #444;">14</td><td style="padding:8px 15px; border:1px solid #444;">12 / 18</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[金仙]</td><td style="padding:8px 15px; border:1px solid #444;">600萬 - 800萬</td><td style="padding:8px 15px; border:1px solid #444;">1200 / 650</td><td style="padding:8px 15px; border:1px solid #444;">12 / 7</td><td style="padding:8px 15px; border:1px solid #444;">7</td><td style="padding:8px 15px; border:1px solid #444;">15</td><td style="padding:8px 15px; border:1px solid #444;">14 / 20</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[太乙真仙]</td><td style="padding:8px 15px; border:1px solid #444;">800萬 - 1000萬</td><td style="padding:8px 15px; border:1px solid #444;">1400 / 750</td><td style="padding:8px 15px; border:1px solid #444;">13 / 8</td><td style="padding:8px 15px; border:1px solid #444;">8</td><td style="padding:8px 15px; border:1px solid #444;">16</td><td style="padding:8px 15px; border:1px solid #444;">16 / 22</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[太乙金仙]</td><td style="padding:8px 15px; border:1px solid #444;">1000萬 - 1200萬</td><td style="padding:8px 15px; border:1px solid #444;">1600 / 850</td><td style="padding:8px 15px; border:1px solid #444;">15 / 10</td><td style="padding:8px 15px; border:1px solid #444;">9</td><td style="padding:8px 15px; border:1px solid #444;">18</td><td style="padding:8px 15px; border:1px solid #444;">18 / 25</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[大羅真仙]</td><td style="padding:8px 15px; border:1px solid #444;">1200萬 - 1500萬</td><td style="padding:8px 15px; border:1px solid #444;">1800 / 950</td><td style="padding:8px 15px; border:1px solid #444;">17 / 12</td><td style="padding:8px 15px; border:1px solid #444;">10</td><td style="padding:8px 15px; border:1px solid #444;">20</td><td style="padding:8px 15px; border:1px solid #444;">20 / 28</td></tr>
            <tr><td style="padding:8px 15px; border:1px solid #444;">[大羅金仙]</td><td style="padding:8px 15px; border:1px solid #444;">1500萬 - 2000萬</td><td style="padding:8px 15px; border:1px solid #444;">2100 / 1100</td><td style="padding:8px 15px; border:1px solid #444;">19 / 14</td><td style="padding:8px 15px; border:1px solid #444;">11</td><td style="padding:8px 15px; border:1px solid #444;">22</td><td style="padding:8px 15px; border:1px solid #444;">22 / 31</td></tr>
            <tr style="background: rgba(255,215,0,0.15);">
              <td style="padding:8px 15px; border:1px solid #444;">[道祖]</td><td style="padding:8px 15px; border:1px solid #444;">2000萬以上</td><td style="padding:8px 15px; border:1px solid #444;">2500 / 1300</td><td style="padding:8px 15px; border:1px solid #444;">21 / 16</td><td style="padding:8px 15px; border:1px solid #444;">12</td><td style="padding:8px 15px; border:1px solid #444;">24</td><td style="padding:8px 15px; border:1px solid #444;">24 / 35</td>
            </tr>
          </tbody>
        </table>
      </div>
    </span>
  </details>
  <span class="data-block">擊殺怪物獲取歷練值，提升自身修仙階級，獲取額外能力提升<BR>
  每次死亡減少1000點歷練值，達金仙階段後，每次死亡額外減少0.1%歷練值</span><BR>
  <span class="h2-red">強化寵物<br>
  <span class="data-block">提升血量與傷害，寵物等級最高80等，開放食用進化果實，進化後機體大提升</span><BR>
  <span class="h2-red">物品查詢系統<br>
  <span class="data-block">在/who頁面裡，可以查詢物品掉落資料</span><BR>
  <span class="h2-red">戰鬥力探測器<br>
  <span class="data-block">可使用戰鬥力探測器，看到玩家的數值與裝備，公開透明一覽無遺</span><BR>
  <span class="h2-red">裝備品階</span><br>
  <span class="data-block">獲取洗煉武防品階卷軸，可變更武防品階</span><BR>
  <span class="h2-red">成就系統</span><br>
  <span class="data-block">解鎖成就取得能力提升</span><BR>
  <span class="h2-red">裝備插卡系統</span><br>
  <span class="data-block">獲取能力卡或技能卡，插入裝備後賦予卡片效果</span><BR>
  <span class="h2-red">轉生能力點</span><br>
  <span class="data-block">轉生後可獲得3點，選擇提升能力值</span><BR>
  <span class="h2-red">休息系統<br>
  <span class="data-block">角色待在安全區域或離線，可累積大量殷海薩經驗祝福</span><BR>
  <span class="h2-red">狩獵任務</span><br>
  <span class="data-block">每日重置，完成任務獎勵：元寶*50、懷舊代幣*50、金幣15萬</span><BR>
  <span class="h2-red">無限大戰</span><br>
  <span class="data-block">每日晚間10點，從傳送師進入，參與打怪搶寶活動</span><BR>
  <span class="h2-red"><del style="opacity: 0.7;">攻城活動</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">開放奇岩城攻城戰，每週六20:00-21:00，攻城開始會有BOSS入侵，攻城結束城堡所屬血盟的在線人員，系統會自動發放獎勵</del></span><BR>
  <span class="h2-red"><del style="opacity: 0.7;">小瑪莉機台</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">兌換代幣遊玩，獲勝可得彩票兌換商品。</del></span><BR>
  <span class="h2-red">拍賣場系統</span><br>
  <span class="data-block">可將物品上架拍賣場，有元寶與金幣拍賣場</span><BR>
  <span class="h2-red">藏寶地宮</span><br>
  <span class="data-block">每日21:40-22:00主城會出現空間法陣，可前往藏寶地宮殺怪奪寶。</span><BR>
  <span class="h2-red">展示區</span><br>
  <span class="data-block">新增的物品皆會有展示商人可查看素質。</span><BR>
  <span class="h2-red">離線商店</span><br>
  <span class="data-block">開立商店後離線，依然會持續掛賣，且不會占用IP上限數量。</span><BR>
  <span class="h2-red">過安定武防加成</span><br>
  <span class="data-block">每過1安定值，額外提升數值。</span><BR>
  <span class="h2-red">道具技能卡</span><br>
  <span class="data-block">多種技能，提高遊戲樂趣</span><BR>
  <span class="h2-red"><del style="opacity: 0.7;">道館挑戰(天幣館/元寶館)</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">可多人挑戰，每場10位BOSS，天幣館開場後需等三十分鐘才能下一場，元寶館無等待時間</del></span><BR>
  <span class="h2-red">裝備祝福系統</span><br>
  <span class="data-block">可將裝備祝福，額外提升能力。</span><BR>
  <span class="h2-red">符石系統</span><br>
  <span class="data-block">符石以龍之血液補充能量，裝備即可提升能力。</span><BR>
  <span class="h2-red"><del style="opacity: 0.7;">賽狗系統</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">下注不只賭金翻倍，還可獲取紅利，紅利可購買商品。</del></span><BR>
  `;

// 3: 職業介紹
DATA_SERVER_2[3] = `<span style="color:red; font-size:1.3rem; font-weight:bold;">◎王族簡介◎</span><br>
  <span class="data-block">基礎生命上限：3500<BR>
  <span style="color:#CC0088">※血盟人數上限50人、有盟徽人數達標可獲取經驗與金幣加成</span><br>
  <span style="color:#CC0088">※可升級血盟可強化盟友能力</span><br>
  <span style="color:#CC0088">※一轉後：王族組隊經驗加成25%</span><BR>
  <span style="color:#CC0088">※衝擊士氣，僅王族職業額外12%機率造成120%傷害</span><BR>
  <span style="color:#CC0088">※被施放精準目標的怪物與玩家，物理承受傷害+10%</span><BR>
  <BR><span style="color:red; font-size:1.2rem; font-weight:bold;">◎王族天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【金剛護體】</span><br>
  被攻擊時有機率[無敵]1秒，每加1點發動率增加1%。<br>
  <span style="color:#28a745; font-weight:bold;">【暴君血脈】</span><br>
  日光術作為(啟動/關閉)，開啟時有特效顯示。<br>
  開啟後增加傷害，同時增加受到的傷害<br>
  每加1點傷害附加7%，受到的傷害提高3.5%。<br>
  持遠距武器附加傷害降低30%<BR>
  <span style="color:#28a745; font-weight:bold;">【屬性專精】</span><br>
  增加武器屬性卷軸發動率，每加1點發動率增加2%<br>
  <span style="color:#28a745; font-weight:bold;">【榮耀治癒】</span><br>
  每加1點道具與技能的補血量提高+4%,<br></span>
  ------------------------------------------<BR>
  <BR><span style="color:red; font-size:1.3rem; font-weight:bold;">◎騎士簡介◎</span><br>
  <span class="data-block">基礎生命上限：3800<BR>
  <span style="color:#CC0088">※反擊屏障機率33%、傷害武器值*5，遠攻也能觸發</span><br>
  <span style="color:#CC0088">※一轉後：裝備臂甲傷害提升5%，裝備盾牌傷害降低10%</span><BR>
  <span style="color:#CC0088">※衝擊之暈單手劍可使用，暈眩秒數為雙手劍的30%</span><BR>
  <br><span style="color:red; font-size:1.2rem; font-weight:bold;">◎騎士天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【魔武專精】</span><br>
  增加武器的魔法傷害，每加1點魔法武器傷害增加8%。<br>
  <span style="color:#28a745; font-weight:bold;">【聖法之盾】</span><br>
  日光束作為(啟動/關閉)<br>
  以魔力吸收25%傷害，每1級魔力吸收0.2點傷害，滿級時魔力即使為0，仍可減免25%傷害，開啟時有特效顯示。<br>
  <span style="color:#28a745; font-weight:bold;">【狂暴致命】</span><br>
  普攻機率造成1.5倍傷害，自身血量越低倍率越高，50%血量達上限3倍，每加1點發動率+2%。<br>
  計算公式=最大血量/當前血量×1.5倍<br>
  <span style="color:#28a745; font-weight:bold;">【神聖壁壘】</span><br>
  面對正前方三個面向的攻擊，每加1點所有傷害降低3%。<br></span>
  ------------------------------------------<BR>
  <BR><span style="color:red; font-size:1.3rem; font-weight:bold;">◎妖精簡介◎</span><br>
  <span class="data-block">基礎生命上限：3000<BR>
  <span style="color:#CC0088">※強化強力屬性精靈</span><br>
  <span style="color:#CC0088">※一轉後：被補血量提高10%</span><br>
  <br><span style="color:red; font-size:1.2rem; font-weight:bold;">◎妖精天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【射擊之箭】</span><br>
  三重矢機率附加目標當前生命3%的隨機傷害(上限3千)，最少造成技能點*10傷害，每加1點發動率增加1%。<br>
  <span style="color:#28a745; font-weight:bold;">【神聖祝福】</span><br>
  恢復類法術效果增加、魂體回魔增加，每加1點補血效果增加5%、回魔量+3滴。<br>
  <span style="color:#28a745; font-weight:bold;">【精通能量】</span><br>
  鋼鐵防護狀態下機率觸發絕對防護傷害降為0。<br>
  烈焰之魂狀態下機率爆擊近戰普攻3倍傷害。<br>
  生命的祝福施放機率給予3倍治癒量。<br>
  暴風神射狀態下機率爆擊遠距普攻1.5倍傷害。<br>
  每加1點發動率+1.5%。<br>
  <span style="color:#28a745; font-weight:bold;">【傷害穿透】</span><br>
  機率造成無視物理防禦(穿透聖界)，近戰每加1點發動率加2.5%，遠距每加1點發動率加2%。<br></span>
  ------------------------------------------<BR>
  <BR><span style="color:red; font-size:1.3rem; font-weight:bold;">◎法師簡介◎</span><br>
  <span class="data-block">基礎生命上限：2900<BR>
  <span style="color:#CC0088">※究光機率紫爆傷害加倍</span><br>
  <span style="color:#CC0088">※一轉後：所有魔法10%機率造成爆擊(提升50%傷害)</span><br>
  <br><span style="color:red; font-size:1.2rem; font-weight:bold;">◎法師天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【致命一擊】</span><br>
  施放傷害魔法有機率無視對方抗魔(對玩家穿透聖界)，每加1點發動率+2%。<br>
  <span style="color:#28a745; font-weight:bold;">【意志集中】</span><br>
  法術命中率提升，每加1點命中率+1%。<br>
  <span style="color:#28a745; font-weight:bold;">【力量爆發】</span><br>
  日光術作為(啟動/關閉)<br>
  開啟後每秒增加耗魔與物理傷害，<br>
  每加1點每秒扣魔10滴、傷害增加15%。<br>
  <span style="color:#28a745; font-weight:bold;">【魔擊累積】</span><br>
  兩秒內持續施放相同魔法增加傷害(最高疊加至4層)，每加1點每層傷害*1%。<br>
  <span style="color:#28a745; font-weight:bold;">【召喚強化】</span><br>
  黑豹平均強度每加1點整體提升約8%，10級進化武裝黑豹最多可召喚兩隻，同時解鎖終極召喚<br></span>
  ------------------------------------------<BR>
  <BR><span style="color:red; font-size:1.3rem; font-weight:bold;">◎黑妖簡介◎</span><br>
  <span class="data-block">基礎生命上限：3200<BR>
  <span style="color:#CC0088">※每轉生一次，雙刀爆擊率額外+1%</span><br>
  <span style="color:#CC0088">※一轉後：物理傷害迴避率+10%</span><br>
  <br><span style="color:red; font-size:1.2rem; font-weight:bold;">◎黑妖天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【背刺襲擊】</span><br>
  在目標敵人後三個面向攻擊，會造成加成傷害，每加1點增加15%傷害。<br>
  <span style="color:#28a745; font-weight:bold;">【劇毒強化】</span><br>
  強化附加劇毒，每加1點每秒中毒傷害增加25滴+自身力量。<br>
  <span style="color:#28a745; font-weight:bold;">【神之跳躍】</span><br>
  有機率閃避所有物理傷害，每加1點閃避機率增加1.5%。<br>
  <span style="color:#28a745; font-weight:bold;">【刀劍之影】</span><br>
  日光術作為(啟動/關閉)<br>
  每下攻擊扣技能點魔力，並造成無視防禦(技能點*15%力量)傷害(穿透聖界)。<br></span>
  ------------------------------------------<BR>
  <BR><span style="color:red; font-size:1.3rem; font-weight:bold;">◎龍騎士簡介◎</span><br>
  <span class="data-block">基礎生命上限：3500<BR>
  <span style="color:#CC0088">※弱點曝光同時提高普攻傷害</span><br>
  <span style="color:#CC0088">※屠宰者附加力量值*弱點[1.5倍、2倍、3倍]的隨機傷害(三刀都附加)</span><br>
  <span style="color:#CC0088">※一轉後：龍騎士血量+500、回血+25</span><BR>
  <br><span style="color:red; font-size:1.2rem; font-weight:bold;">◎龍騎士天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【屠宰擊殺】</span><br>
  屠宰者附加目標當前生命3%的隨機傷害(上限4千)，最少造成技能點*10傷害，每加1點發動機率增加2%。<br>
  <span style="color:#28a745; font-weight:bold;">【乾坤挪移】</span><br>
  將目前傷害100%轉為自身吸血，每加1點發動機率增加2%。<br>
  <span style="color:#28a745; font-weight:bold;">【強之護鎧】</span><br>
  強化自身減傷，每加1點受到的所有傷害減免2%。<br>
  <span style="color:#28a745; font-weight:bold;">【嗜殺血脈】</span><br>
  每加1點普攻提高2%傷害，目標血量越低傷害越高，50%血量達上限技能點x4%傷害<br>
  計算公式=最大血量/當前血量×技能點x2%<BR></span>
  ------------------------------------------<BR>
  <BR><span style="color:red; font-size:1.3rem; font-weight:bold;">◎幻術師簡介◎</span><br>
  <span class="data-block">基礎生命上限：3100<BR>
  <span style="color:#CC0088">※奇古獸普攻20%機率無視魔防(穿透聖界)</span><br>
  <span style="color:#CC0088">※一轉後：10%機率魔法傷害無視魔防</span><br>
  <br><span style="color:red; font-size:1.2rem; font-weight:bold;">◎幻術師天賦◎</span><br>
  <span style="color:#28a745; font-weight:bold;">【心靈爆破】</span><br>
  增加心靈破壞的傷害，每加1點傷害與耗魔附加20%智力。<br>
  <span style="color:#28a745; font-weight:bold;">【毀壞之身】</span><br>
  增加骷髏毀壞命中率，每加1點機率增加2%。<br>
  <span style="color:#28a745; font-weight:bold;">【痛苦化身】</span><br>
  自身血量越少減免傷害越高，每加1點機率+5%。<br>
  (減免算法:最大血量/目前血量*100，最多減免1000)<br>
  <span style="color:#28a745; font-weight:bold;">【衝擊封印】</span><br>
  攻擊有機率讓對方無法攻擊2秒，每加1點機率增加1.5%。</span>`;

// 5: 地圖介紹
DATA_SERVER_2[5] = `<br><span class="h2-red">BOSS召喚塔</span><br>
  <span class="data-block">獲取BOSS怨念，可前往召喚BOSS，召喚的BOSS掉寶率提升50%</span><br>
  <br><span class="h2-red">武防擴孔區</span><br>
  <span class="data-block">獲取擴孔道具，可插入BOSS卡或技能卡</span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">德古拉/十字軍密道(單屬性材料區)</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">擊殺低階BOSS機率打開傳送門</del></span><br>
  <br><span class="h2-red">藏寶地宮</span><br>
  <span class="data-block">每日21:40-22:00主城出現傳送陣，限量一百隻藏寶怪前往獵殺</span><br>
  <br><span class="h2-red">賞金地宮</span><br>
  <span class="data-block">懷舊幣或元寶購買鑰匙，輕鬆殺怪獲取金幣，可隨時進出地圖，限時1小時</span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">墓穴墳場</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">由傳送師進入，限定擊殺1000隻後將會傳出無法再進入，可蒐集紋樣相關材料</del></span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">屍魂塔單人副本(10間副本房，超過人數需等待)</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">每周結算排名可領取獎賞，可賺取屍魂幣與地圖內商人購買物品</del></span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">單人BOSS挑戰(5間房間，超過人數需等待)</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">每周結算排名可領取獎賞，可賺取極限幣與入場NPC購買物品</del></span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">學院戰場</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">每日21:15投票決定活動模式，21:20-21:40由傳送師進入，賺取學院積分與學院幣，可與學院管理員購買物品</del></span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">大逃殺活動地圖</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">每日21:00於傳送師或大逃殺報名NPC進場，賺取生存活動券，可與NPC兌換物品，區分兩種模式：<BR>
  1.分組廝殺模式：玩家隨機分隊廝殺<br>
  2.BOSS生存模式：躲過BOSS的追殺，存活到最後</del></span><br>`;

// 6: 武器介紹
DATA_SERVER_2[6] = `<span class="h2-red">遺忘之島-古代的武器</span><br>
  <span class="data-block">兌換NPC主城可見。</span><BR>
  <br><span class="h2-red">暗黑武器</span><br>
  <span class="data-block">兌換NPC主城可見。</span><BR>
  <BR><span class="h2-red">底比斯武器</span><br>
  <span class="data-block">兌換NPC主城可見。</span><BR>
  <br><span class="h2-red">特殊武器</span><br>
  <span class="data-block">攻擊附帶魔法的武器，兌換NPC主城可見。</span><BR>
  <br><span class="h2-red"><del style="opacity: 0.7;">倖存者武器</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">攻擊附帶強力魔法，於大逃殺活動獲取積分後與商人購買。</del></span><BR>
  <br><span class="h2-red"><del style="opacity: 0.7;">戰神武器</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">武器傷害大幅提升，攻擊附帶強力魔法，傷害來源主屬性，兌換NPC主城可見。</del></span><BR>`;

// 7: 防具介紹
DATA_SERVER_2[7] = `<span class="h2-red">遺忘之島-古代的防具</span><br>
  <span class="data-block">兌換NPC主城可見。</span><BR>
  <BR><span class="h2-red">各類王裝</span><br>
  <span class="data-block">仿正服素質與掉落。</span><BR>
  <br><span class="h2-red">龍麟盔甲</span><br>
  <span class="data-block">兌換NPC主城可見。</span><BR>
  <br><span class="h2-red">屬性內衣</span><br>
  <span class="data-block">元寶或代幣可購買。</span><BR>
  <br><span class="h2-red">臂甲</span><br>
  <span class="data-block">元寶或代幣可購買。</span><BR>
  <br><span class="h2-red"><del style="opacity: 0.7;">單屬性頭、手、鞋、斗</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">狩獵低階BOSS可開啟傳送門，或透過元寶購買傳送捲，蒐集材料製作。</del></span><BR>
  <br><span class="h2-red"><del style="opacity: 0.7;">雙屬性頭、手、鞋、斗</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">+8單屬性裝備，並狩獵BOSS德古拉、白騎士獲取雙屬性製作秘笈即可製作。</del></span><BR>
  <br><span class="h2-red"><del style="opacity: 0.7;">脛甲</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">破軍脛甲：防禦-3，魔法命中+5，PVP傷害+5，每強化+1，PVP傷害+1<BR>
  禦守脛甲：防禦-3，魔法命中+5，PVP物理減免+5，每強化+1，PVP物理減免+1<BR>
  獵紋α、β、γ屬性，對應單、雙、三屬性附加，屬性分類如下<BR>
  數值+60~300：血量、魔量。數值+2~10：魔法減免。數值+1~5：物理減免、藥水回復量、回血量、回魔量。<BR>
  數值+1~+3：傷害(近、遠都有效)、命中(近、遠都有效)、力、敏、智、魔攻、防禦、抗魔。</del></span><BR>
  
  <br><span class="h2-red"><del style="opacity: 0.7;">光圈符文圖案介紹</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">基礎光圈符文-透過小瑪莉NPC使用彩票兌換。</del></span><BR>
  <div class="rune-table-container">
    <table>
      <tr>
        <td><img src="Image/C1.jpg" alt="光圈符文(輪)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(輪)</del></span></td>
        <td><img src="Image/C2.jpg" alt="光圈符文(焰)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(焰)</del></span></td>
        <td><img src="Image/C3.jpg" alt="光圈符文(霜)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(霜)</del></span></td>
        <td><img src="Image/C4.jpg" alt="光圈符文(曜)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(曜)</del></span></td>
        <td><img src="Image/C5.jpg" alt="光圈符文(幻)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(幻)</del></span></td>
      </tr>
    </table>
  </div>
  <BR>
  <span class="data-block"><del style="opacity: 0.7;">附魔光圈符文</del></span><BR>
  <div class="rune-table-container">
    <table>
      <tr>
        <td><img src="Image/C6.jpg" alt="光圈符文(惡)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(惡)</del></span></td>
        <td><img src="Image/C7.jpg" alt="光圈符文(雨)" width="110" style="opacity: 0.65;"><br><span class="data-block"><del style="opacity: 0.7;">光圈符文(雨)</del></span></td>
      </tr>
    </table>
  </div>`;

// 9: 道具介紹
DATA_SERVER_2[9] = `<span class="h2-red">永久藥水</span><br>
  <span class="data-block">可狩獵獲取藥水提煉劑紅->橙->白->啤酒，提高喝水恢復量，升級消耗金幣量會增加，商店有永久紅水可購買</span><br>
  <br><span class="h2-red">永久加速類道具</span><br>
  <span class="data-block">名譽貨幣、巧克力蛋糕狩獵購買皆可獲得，可製作三段加速藥水，</span><br>
  <br><span class="h2-red">地區徽章</span><br>
  <span class="data-block">在各區域狩獵可獲取證明，可與NPC製作或升級</span><br>
  <br><span class="h2-red">BOSS徽章</span><br>
  <span class="data-block">狩獵BOSS取得BOSS證明，可與NPC製作與升級，與高階BOSS材料可再升級</span><br>
  <br><span class="h2-red">傲慢的祝福水晶</span><br>
  <span class="data-block">前往傲慢之塔狩獵怪物，獲取水晶與強化卷軸</span><br>
  <br><span class="h2-red">聖誕鈴鐺</span><br>
  <span class="data-block">聖誕節活動裝備道具，現於元寶商人處可購買</span><br>
  <br><span class="h2-red">中階BOSS證明</span><br>
  <span class="data-block">中階BOSS狩獵獲取製作，可再與高階BOSS材料升級</span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">倖存者徽章</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">大逃殺活動獲取積分，用積分與商人購買</del></span><br>
  <br><span class="h2-red">萬能藥製作</span><br>
  <span class="data-block">夢幻之島蒐集純白萬能藥可以製作</span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">紋樣系統</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">紋樣系統道具可在消耗品商人處購買，可於功能性製作NPC製作相關丹藥</del></span><br>
  <br><span class="h2-red">商店交易貨幣</span><br>
  <span class="data-block">開設商店專用交易貨幣1:1000金幣，可以更好的交易高單價商品</span><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">武器附魔石(LV1-LV10)</del></span><br>
  <span class="h2-blue"><del style="opacity: 0.7;">※噬血※(近戰武器恢復生命為2倍，法杖除外，遠距武器機率減半)</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">(50+Lv*5)%機率攻擊隨機恢復1~(20+Lv*3)點生命值，附魔成功率為10%，失敗保持原樣</del><br></span>
  <span class="h2-blue"><del style="opacity: 0.7;">※噬靈※</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">(15+Lv)%機率攻擊奪取(LV*3)點魔力值，附魔成功率為10%，失敗保持原樣</del><br>
  <br><span class="h2-red"><del style="opacity: 0.7;">裝備附魔石(LV1-LV5)</del></span><br>
  <span class="h2-blue"><del style="opacity: 0.7;">※盔甲減傷附魔卷軸※</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">受到物理傷害(Lv*5)%機率降低(LV*5)%物理傷害，附魔成功率為10%，失敗保持原樣</del><br></span>
  <span class="h2-blue"><del style="opacity: 0.7;">※靴子閃避附魔卷軸※</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">受到物理傷害(Lv*2)%機率迴避傷害，附魔成功率為10%，失敗保持原樣</del><br></span>
  <span class="h2-blue"><del style="opacity: 0.7;">※斗篷魔減附魔卷軸※</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">受到魔法傷害(Lv*5)%機率降低(LV*5)%魔法傷害，附魔成功率為10%，失敗保持原樣</del><br></span>

  <br><span class="h2-red">四屬性武器卷軸</span><br>
  <span class="h2-blue">※火屬性※</span><br>
  <span class="data-block">
    Lv1.火之：攻擊6%機率造成1.2倍傷害<br>
    Lv2.烈焰：攻擊7%機率造成1.4倍傷害<br>
    Lv3.火靈：攻擊8%機率造成1.6倍傷害<br>
    Lv4.赤炎：攻擊9%機率造成1.8倍傷害<br>
    Lv5.火魂：攻擊10%機率造成2.0倍傷害</span><br>
  <span class="h2-blue">※地屬性※</span><br>
  <span class="data-block">Lv1.地之：攻擊5%機率造成定身效果0.3秒<br>
    Lv2.崩裂：攻擊5%機率造成定身效果0.6秒<br>
    Lv3.地靈：攻擊5%機率造成定身效果0.9秒<br>
    Lv4.地裂：攻擊5%機率造成定身效果1.2秒<br>
    Lv5.地魂：攻擊5%機率造成定身效果1.5秒</span><br>
  <span class="h2-blue">※風屬性※</span><br>
  <span class="data-block">Lv1.風之：攻擊30%機率造成2x2範圍的40點傷害<br>
    Lv2.暴風：攻擊35%機率造成2x2範圍的60點傷害<br>
    Lv3.風靈：攻擊40%機率造成3x3範圍的80點傷害<br>
    Lv4.蒼嵐：攻擊45%機率造成3x3範圍的100點傷害<br>
    Lv5.風魂：攻擊50%機率造成4x4範圍的120點傷害</span><br>
  <span class="h2-blue">※水屬性※</span><br>
  <span class="data-block">Lv1.水之：攻擊12%機率回復12點魔力<br>
    Lv2.海嘯：攻擊14%機率回復14點魔力<br>
    Lv3.水靈：攻擊16%機率回復16點魔力<br>
    Lv4.霜凍：攻擊18%機率回復18點魔力<br>
    Lv5.水魂：攻擊20%機率回復20點魔力</span><br>
  <br><span class="h2-red">洗鍊武防品階卷軸</span><br>
  <span class="h2-blue">※廢品※</span><br>
  <span class="data-block">武器:傷害-2、命中-2、魔攻-2、力敏智-2、生命魔力-50<br>
  防具:力敏智-1、抗魔-2、減免-2、生命魔力-40、回血魔-2、藥水量-1%</span><br>
  <span class="h2-blue">※下品※</span><br>
  <span class="data-block">武器:生命魔力+20<br>防具:生命魔力+10</span><br>
  <span class="h2-blue">※上品※</span><br>
  <span class="data-block">武器:傷害+1、命中+1、生命魔力+50<br>防具:減免+1、生命魔力+30</span><br>
  <span class="h2-blue">※黃階※</span><br>
  <span class="data-block">武器:傷害+2、命中+2、魔攻+1、力敏智+1、生命魔力+80<br>防具:抗魔+1、減免+2、生命魔力+50、回血魔+1</span><br>
  <span class="h2-blue">※玄階※</span><br>
  <span class="data-block">武器:傷害+3、命中+3、魔攻+2、力敏智+2、魅力+1、生命魔力+120<br>防具:力敏智+1、抗魔+1、減免+3、生命魔力+75、回血魔+2、藥水量+1%</span><br>
  <span class="h2-blue">※地階※</span><br>
  <span class="data-block">武器:傷害+4、命中+4、魔攻+3、力敏智+3、魅力+2、生命魔力+180<br>防具:力敏智+1、魅力+1、抗魔+2、減免+4、生命魔力+100、回血魔+3、藥水量+2%</span><br>
  <span class="h2-blue">※天階※</span><br>
  <span class="data-block">武器:傷害+5、命中+5、魔攻+4、力敏智+4、魅力+3、生命魔力+250<br>防具:力敏智+2、魅力+1、抗魔+3、減免+5、生命魔力+125、回血魔+4、藥水量+3%</span><br>
  <br><span class="h2-red">技能卡介紹(裝備遠距武器觸發機率減半)</span><br>
  <span class="data-block">獲取低階技能卡箱(技能卡無CD):無限大戰、藏寶地宮、武防擴孔區<br>
  狩獵獲取技能卡箱，主城NPC可升階與重製技能卡箱<BR>武器插孔攻擊+1%觸發技能(相同卡片僅能插一張)<br>
  防具插孔被攻擊+1%觸發技能(相同部位相同卡片僅能插一張)</span><br>
  <span class="h2-blue">※低階技能卡※</span><br>
  <span class="data-block">[光]箭、[初]級治癒術、[寒]冷戰慄、[專]注、[尖]刺盔甲、屬性防[禦]、幻覺：[歐]吉、[弱]化術<BR>
  [淨]化精神、[疾]病術、覺醒：[安]塔瑞斯、[附]加劇毒、魔法[防]禦</span><br>
  <span class="h2-blue">※中階技能卡※</span><br>
  <span class="data-block">[壞]物術、吸血鬼之[吻]、[堅]固防護、[增]幅防禦、[大]地防護、幻覺：巫[妖]、[暗]影閃避<BR>
  水之[元]氣、水之防[護]、[洞]察、[中]級治癒術、[火]焰武器、燃燒的火[球]、[毒]性抵抗、[狂]暴術<BR>
  生命之[泉]、[緩]速術、[耐]力、致命身[軀]、[魔]力奪取、幻覺：[鑽]石高崙、冰[錐]、龍之護[鎧]</span><br>
  <span class="h2-blue">※高階技能卡※</span><br>
  <span class="data-block">冰[雪]暴、[屬]性之火、[燃]燒鬥志、暴風神[射]、木乃伊的詛[咒]、[污]濁之水、風之[枷]鎖<BR>
  火風[暴]、烈炎[武]器、[烈]炎術、魔法消[除]、藥水[霜]化術、衝擊之[暈]、[鋼]鐵防護、[鏡]像<BR>
  [閃]避提升、[高]級治癒術、[雙]重破壞、雷[霆]風暴、骷[髏]毀壞、[奪]命之雷、魔法[相]消術</span><br>
  <span class="h2-blue">※頂階技能卡※</span><br>
  <span class="data-block">[三]重矢、[反]擊屏障、[屠]宰者、[流]星雨、烈焰之[魂]、生命的[祝]福、[破]壞盔甲<BR>
  [究]極光裂術、[精]準射擊、[聖]結界、[全]部治癒術</span><br>
  <span class="h2-blue"><del style="opacity: 0.7;">※九字真言技能卡(2%機率)※</del></span><br>
  <span class="data-block"><del style="opacity: 0.7;">[臨]屠宰者、[兵]三重矢、[鬥]烈焰之魂、[者]究極光裂術、[皆]流星雨、[陣]聖結界、[列]破壞盔甲、[前]精準射擊、[行]反擊屏障</del></span><br>
  `;

// 12: 下載專區
DATA_SERVER_2[12] = `<span class="h2-red">遊戲主程式</span><BR>
  <button class="download-btn" onclick="window.open('https://drive.google.com/file/d/1Tg5y-j_uhMqINrvND64S8KJ1F4BpkBZL/view?usp=drive_link','_blank')">載點1 (Google Drive)</button>
  <button class="download-btn" onclick="window.open('https://drive.google.com/file/d/1goxsTLAyDYTq2WDPZob2YSlNLD0JSctz/view?usp=drive_link','_blank')">載點2 (Google Drive)</button>
  <br><br>
  <span class="data-block">
    下載後解壓縮，解壓縮密碼：<strong style="color:red;">1234</strong>，執行 launcher.exe 更新完成即可登入<br>
    有缺少內容可再下載登入器補丁。如有問題可先至疑難雜症查看常見問題解決方式，仍無法解決可聯繫客服協助處理。
  </span>
  <br><br>
  <span class="h2-red">登入器補丁 v5 (12/14)</span><BR>
  <button class="download-btn" onclick="window.open('https://drive.google.com/file/d/1Bxp49cP8AZQNTN_zWnWV7-q2NW4HFa68/view?usp=drive_link','_blank')">載點1 (Google Drive)</button>
  <br><br>
  <span class="data-block">
    解壓縮後放入新版天堂目錄裡，點兩下執行檔案，等待自動吃檔完成，執行 launcher.exe 登入。
  </span>
  <br><br>
  <span class="h2-red">切換舊版懷舊天堂補丁 v2</span><BR>
  <button class="download-btn" onclick="window.open('https://drive.google.com/file/d/1SEqLIowgxGAX_IGuHEkeAqxv1NQNQWyj/view?usp=drive_link','_blank')">載點1 (Google Drive)</button>
  <br><br>
  <span class="data-block">
    解壓縮後放入新版天堂目錄裡，點兩下執行檔案，等待自動吃檔完成，執行 login.exe 登入。
  </span>`;

// 13: 贊助相關
DATA_SERVER_2[13] = `<button class="download-btn" onclick="openDisclaimer()">※※免責聲明※※</button><BR><BR>
  <span class="h2-red">開服需要成本，小小贊助即可，用以維護伺服器<BR>
  請聯繫LINE客服提供贊助方式<BR>
  只接受小額贊助，感謝大家支持。​​<BR>
  請玩家確認是出自於個人意願贊助伺服器，贊助後無法退費。</span><BR><br>
  <span class="h2-blue">LINE管理員：@774twnfm<BR>
  或按右下 Donate 按鈕掃描 QR 碼</span><BR><BR>
  <span class="h2-purple">贊助方案選擇如下：<BR>
  1.元寶比值1:50。 2.每周寶箱50元。 3.每月寶箱100元。 4.新手基礎禮包100元。 5.新手高階禮包1000元。 6.萬能藥販售</span><BR>
  <BR><span class="h2-green">新手基礎禮包100元 (內容物皆可轉移)：</span><BR>
  <span class="data-block">+7新手商店武器製作圖紙(自選)、經驗娃娃LV4、VIP4、海音戰場徽章(第四階段)、傲慢的祝福水晶LV4、<BR>
  白娃娃30箱、白變身卡30箱、天幣500萬、1000元寶</span><BR>
  <BR><span class="h2-green">新手高階禮包1000元 (內容物皆可轉移)：</span><BR>
  <span class="data-block">+8新手商店武器製作圖紙(自選)、經驗娃娃LV10、VIP9、精墓戰場徽章(滿階)、傲慢的祝福水晶LV9、<BR>
  名譽貨幣(永久)、巧克力蛋糕(永久)、白娃娃300箱、白變身卡300箱、天幣1億、1萬元寶</span><BR>
  <BR><span class="h2-green">50元贊助方案-每周寶箱 (每個角色身上只能有一個，無法領取第二個，不可轉移)：</span><BR>
  <span class="data-block">寶箱可以開啟7次，每次開啟需等待20小時，才可再次開啟<BR>
  單次開啟獲得500元寶、100萬天幣，總共3500元寶、700萬天幣</span><BR>
  <BR><span class="h2-green">100元贊助方案-每月寶箱 (每個角色身上只能有一個，無法領取第二個，不可轉移)：</span><BR>
  <span class="data-block">寶箱可以開啟30次，每次開啟需等待20小時，才可再次開啟<BR>
  單次開啟獲得400元寶、100萬天幣，總共12000元寶、3000萬天幣</span><BR>
  <BR><span class="h2-green">萬能藥販售 (能力最高35點，不限制使用瓶數，可轉移)：</span><BR>
  <span class="data-block">單筆購買一瓶每瓶5元，十瓶以上每瓶4元，體質、精神隨時可使用，其餘能力須1轉後使用</span><BR>`;

// 14: 推廣相關
DATA_SERVER_2[14] = `
  <span class="h2-red">《 推廣禮包 》</span><br>
  <span class="data-block">
    完成以下步驟，可領取推廣禮盒。<br>
    請點擊此連結：<a href="https://www.facebook.com/share/p/1BaWBuzd19/" target="_blank" style="color: #4ea1f3; font-weight: bold; text-decoration: underline;">https://www.facebook.com/share/p/1BaWBuzd19/</a>，並在任意5個公開FB私服社團分享，並寫上日期與角色ID。。<br>
    回報LINE客服：@774twnfm，必須有兩項（缺一不可）：<br>
    1. 你分享到的社團文章截圖。<br>
    2. 你在社團裡的文章連結網址。<br>
  </span><br>
  <span class="h2-blue">推廣禮包內容：</span><br>
  <span class="data-block">
    懷舊幣*250、元寶*100<BR>
  </span><br><br>
  <span class="h2-purple">列出5個公開 FB 私服社團連結(其他公開社團也可以)：</span><br>
  <span class="data-block">
    1. <a href="https://www.facebook.com/share/g/1E8bWGWxxB/" target="_blank" style="color: #4ea1f3; text-decoration: underline;">https://www.facebook.com/share/g/1E8bWGWxxB/</a><br>
    2. <a href="https://www.facebook.com/share/g/1JEXSJPmrb/" target="_blank" style="color: #4ea1f3; text-decoration: underline;">https://www.facebook.com/share/g/1JEXSJPmrb/</a><br>
    3. <a href="https://www.facebook.com/share/g/1Ht2deT7v2/" target="_blank" style="color: #4ea1f3; text-decoration: underline;">https://www.facebook.com/share/g/1Ht2deT7v2/</a><br>
    4. <a href="https://www.facebook.com/share/g/1F5aS6hbqh/" target="_blank" style="color: #4ea1f3; text-decoration: underline;">https://www.facebook.com/share/g/1F5aS6hbqh/</a><br>
    5. <a href="https://www.facebook.com/share/g/1FJbhBcGtA/" target="_blank" style="color: #4ea1f3; text-decoration: underline;">https://www.facebook.com/share/g/1FJbhBcGtA/</a>
  </span>
`;

// 二服「武器介紹」(索引 6) 暫時維持與一服相同，待二服武器數據更新完成後再取消註解啟用
// DATA_SERVER_2[6] = "__WEAPON_SHOWCASE_S2__";
