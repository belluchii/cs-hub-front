<script setup lang="ts"></script>

<template>
  <div class="detail-panel">
    <div class="panel-hero">
      <div class="panel-seed card-text">#1 GLOBAL SEED</div>
      <div class="panel-teamname title-text">TEAM VITALITY</div>
    </div>
    <div class="panel-stats">
      <div class="stat-box">
        <div class="stat-box-label card-text">WIN RATE</div>
        <div class="stat-box-val orange title-text">78.4%</div>
        <div class="stat-bar"><div class="stat-bar-fill" style="width: 78%"></div></div>
      </div>
      <div class="stat-box">
        <div class="stat-box-label card-text">WIN STREAK</div>
        <div class="stat-box-val green title-text">5 WINS</div>
        <div class="stat-bar"><div class="stat-bar-fill green" style="width: 100%"></div></div>
      </div>
    </div>

    <div class="panel-roster">
      <div class="panel-section-label card-text">TACTICAL ROSTER</div>
      <div class="roster-grid">
        <div class="player-card">
          <div class="player-avatar">ZYW</div>
          <div class="player-name card-text">ZYWO0</div>
          <div class="player-role card-text">AWP / Star</div>
        </div>
        <div class="player-card">
          <div class="player-avatar">APX</div>
          <div class="player-name card-text">APEX</div>
          <div class="player-role card-text">IGL / Entry</div>
        </div>
        <div class="player-card">
          <div class="player-avatar">FLM</div>
          <div class="player-name card-text">FLAMEZ</div>
          <div class="player-role card-text">Rifler / Core</div>
        </div>
      </div>
    </div>
    <div class="panel-results">
      <div class="panel-section-label card-text">RECENT PERFORMANCE</div>
      <div class="result-row win">
        <div class="result-date card-text">24/05</div>
        <div class="result-vs body-text">FaZe Clan</div>
        <div class="result-score win card-text">W [13-11]</div>
      </div>
      <div class="result-row win">
        <div class="result-date card-text">22/05</div>
        <div class="result-vs body-text">NaVi</div>
        <div class="result-score win card-text">W [2-0]</div>
      </div>
      <div class="result-row loss card-text">
        <div class="result-date">18/05</div>
        <div class="result-vs body-text">MOUZ</div>
        <div class="result-score loss card-text">L [10-13]</div>
      </div>
    </div>
    <div class="panel-cta">
      <button class="cta-btn card-text">FULL ANALITY→</button>
    </div>
  </div>
</template>

<style scoped>
.detail-panel {
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  border-radius: 12px;
  overflow: hidden;
  position: sticky;
  z-index: 100;
  top: 100px;
  height: fit-content;
}

.panel-hero {
  padding: 20px;
  border-bottom: 1px solid rgb(var(--border));
}

.panel-seed {
  color: rgb(var(--accent));
  margin-bottom: 6px;
}

.panel-teamname {
  color: rgb(var(--text));
}

.panel-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid rgb(var(--border));
}

.stat-box {
  padding: 16px 18px;
  border-right: 1px solid rgb(var(--border));
}

.stat-box:last-child {
  border-right: none;
}

.stat-box-label {
  color: rgb(var(--muted));
  margin-bottom: 6px;
}

.stat-box-val.orange {
  color: rgb(var(--accent));
}
.stat-box-val.green {
  color: rgb(var(--win));
}

.stat-bar {
  height: 3px;
  background: rgb(var(--border));
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
}

.stat-bar-fill {
  height: 100%;
  border-radius: 2px;
  background: rgb(var(--accent));
}

.stat-bar-fill.green {
  background: rgb(var(--win));
}

.panel-roster {
  padding: 16px 18px;
  border-bottom: 1px solid rgb(var(--border));
}

.panel-section-label {
  color: rgb(var(--muted));
  margin-bottom: 12px;
}

.roster-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.player-card {
  background: rgb(var(--surface2));
  border: 1px solid rgb(var(--border));
  border-radius: 7px;
  padding: 10px 8px;
  text-align: center;
}

.player-avatar {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  background: rgb(var(--border));
  margin: 0 auto 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgb(var(--muted));
}

.player-name {
  color: rgb(var(--text));
  margin-bottom: 2px;
}

.player-role {
  color: rgb(var(--muted));
}

.panel-results {
  padding: 16px 18px;
  border-bottom: 1px solid rgb(var(--border));
}

.result-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid rgb(var(--border));
  position: relative;
}

.result-row:last-child {
  border-bottom: none;
}

.result-row::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  border-radius: 2px;
}

.result-row.win::after {
  background: rgb(var(--win));
}
.result-row.loss::after {
  background: rgb(var(--live));
}

.result-date {
  color: rgb(var(--muted));
}

.result-vs {
  color: rgb(var(--text));
}

.result-score {
  padding-right: 10px;
}

.result-score.win {
  color: rgb(var(--win));
}
.result-score.loss {
  color: rgb(var(--live));
}

.panel-cta {
  padding: 16px 18px;
}

.cta-btn {
  width: 100%;
  background: rgb(var(--accent));
  color: #0a0a0b;
  border: none;
  padding: 12px;
  border-radius: 7px;
  cursor: pointer;
}
</style>
