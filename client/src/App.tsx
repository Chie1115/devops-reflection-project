import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ElivraAI from "./pages/ElivraAI";
import Consulting from "./pages/Consulting";
import ProjectManagement from "./pages/ProjectManagement";
import OperationalSecurity from "./pages/OperationalSecurity";
import About from "./pages/About";
import Contact from "./pages/Contact";

function Router() {
  return (
    <>
      <Header />
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/tjanster"} component={Services} />
        <Route path={"/elivra-ai"} component={ElivraAI} />
        <Route path={"/konsultverksamhet"} component={Consulting} />
        <Route path={"/projektledning"} component={ProjectManagement} />
        <Route path={"/operativ-sakerhet"} component={OperationalSecurity} />
        <Route path={"/om-oss"} component={About} />
        <Route path={"/kontakt"} component={Contact} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
