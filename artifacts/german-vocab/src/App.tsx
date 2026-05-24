import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import { LanguageProvider } from "@/contexts/language-context";

import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Library from "@/pages/library";
import AddWord from "@/pages/add-word";
import QuizImage from "@/pages/quiz-image";
import QuizGerman from "@/pages/quiz-german";
import QuizMatch from "@/pages/quiz-match";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/library" component={Library} />
      <Route path="/add" component={AddWord} />
      <Route path="/quiz/image" component={QuizImage} />
      <Route path="/quiz/german" component={QuizGerman} />
      <Route path="/quiz/match" component={QuizMatch} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Layout>
              <Router />
            </Layout>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;