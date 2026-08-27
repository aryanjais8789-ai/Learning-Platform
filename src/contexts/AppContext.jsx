/**
 * AppContext — combines all context providers into a single wrapper.
 */
import { ThemeProvider } from './ThemeContext';
import { ExamProvider } from './ExamContext';
import { UserProvider } from './UserContext';

export function AppProvider({ children }) {
  return (
    <ThemeProvider>
      <UserProvider>
        <ExamProvider>
          {children}
        </ExamProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
