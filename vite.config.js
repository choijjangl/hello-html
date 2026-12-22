import { defineConfig } from 'vite';

// 하위 경로에 배포해도 동작하도록 상대 경로 사용
export default defineConfig({ base: './' });
