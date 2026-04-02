import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router';
import { Toaster } from "./components/ui/sonner.tsx"
import { ThemeProvider } from './components/theme-provider.tsx';
import RootLayout from './pages/layout.tsx'; //전역 레이아웃 컴포넌트
import App from './pages' //메인페이지
import AuthCallback from './pages/auth/callback.tsx';
import SignUp from './pages/sign-up'; //회원가입 페이지
import SignIn from './pages/sign-in'; //로그인 페이지
import CreateTopic from './pages/topics/[topic_id]/create.tsx'; //토픽 생성
import TopicDetail from './pages/topics/[topic_id]/detail.tsx';
import './index.css'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout/>}>
            <Route index element={<App />} />
            <Route path="sign-in" element={<SignIn />} />  
            <Route path="sign-up" element={<SignUp />} />  
            <Route path="topics/:id/create" element={<CreateTopic />} /> 
            <Route path="topics/:id/detail" element={<TopicDetail />} />  
            <Route path="auth/callback" element={<AuthCallback />} />  
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster richColors position="top-center"/>
    </ThemeProvider>
  </StrictMode>
)
