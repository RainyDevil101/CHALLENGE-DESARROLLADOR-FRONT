<template>
  <footer class="app-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-info">
          <p>Los Héroes, Counter Challenge</p>
          <p class="footer-subtitle">Built with Nuxt.js, Vue 3, and Vuex</p>
          <p class="footer-theme">Tema utilizado: <span><a href="https://tweakcn.com/editor/theme?theme=cyberpunk"
                target="_blank">Cyberpunk</a></span></p>
          <p class="footer-theme">
            <span>Desarrollado por:</span>
          <a href="alexisherrera.cl"> Alexis Herrera</a>
          </p>
        </div>

        <div class="footer-stats">
          <span class="total-sum">
            Total Sum: <strong>{{ totalSum }}</strong>
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useCounters } from '../../counter/composables/useCounters'

const { totalCounters } = useCounters()
const totalSum = totalCounters
</script>

<style scoped>
.app-footer {
  background: var(--color-dark-text);
  color: var(--color-white);
  margin-top: auto;
  border-top: 2px solid var(--color-accent);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}

.footer-info p {
  margin: 4px 0;
}

.footer-subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.footer-stats {
  display: flex;
  align-items: center;
}

.total-sum {
  font-size: 1.1rem;
  color: var(--color-secondary-accent);
  background: rgba(0, 255, 204, 0.1);
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid rgba(0, 255, 204, 0.3);
}

.total-sum strong {
  font-weight: 700;
  font-size: 1.2rem;
}

.footer-theme a {
  font-size: 0.9rem;
  color: var(--color-secondary-accent);
  text-decoration: none;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
}
</style>