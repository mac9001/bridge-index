import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { BridgeDetailPage } from './pages/BridgeDetailPage';
import { BridgesPage } from './pages/BridgesPage';
import { ComparePage } from './pages/ComparePage';
import { GroupPage } from './pages/GroupPage';
import { HomePage } from './pages/HomePage';
import { ListDetailPage } from './pages/ListDetailPage';
import { ListsIndexPage } from './pages/ListsIndexPage';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './pages/StaticPages';

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bridges/" element={<BridgesPage />} />
        <Route path="/bridges" element={<BridgesPage />} />
        <Route path="/bridges/:id/" element={<BridgeDetailPage />} />
        <Route path="/bridges/:id" element={<BridgeDetailPage />} />
        <Route path="/compare/" element={<ComparePage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/lists/" element={<ListsIndexPage />} />
        <Route path="/lists" element={<ListsIndexPage />} />
        <Route path="/lists/:id/" element={<ListDetailPage />} />
        <Route path="/lists/:id" element={<ListDetailPage />} />
        <Route path="/regions/:id/" element={<GroupPage kind="region" />} />
        <Route path="/regions/:id" element={<GroupPage kind="region" />} />
        <Route path="/types/:id/" element={<GroupPage kind="type" />} />
        <Route path="/types/:id" element={<GroupPage kind="type" />} />
        <Route path="/materials/:id/" element={<GroupPage kind="material" />} />
        <Route path="/materials/:id" element={<GroupPage kind="material" />} />
        <Route path="/eras/:id/" element={<GroupPage kind="era" />} />
        <Route path="/eras/:id" element={<GroupPage kind="era" />} />
        <Route path="/countries/:id/" element={<GroupPage kind="country" />} />
        <Route path="/countries/:id" element={<GroupPage kind="country" />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy/" element={<PrivacyPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms/" element={<TermsPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}
