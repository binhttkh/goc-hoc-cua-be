import './styles/base.css';
import './styles/layout.css';
import './styles/learn.css';
import './styles/demo.css';
import './styles/features.css';
import './styles/polish.css';
import { installCloud } from './cloud/supabase';

if (!__SINGLE__) import('./fonts');
installCloud();
// Phần giao diện chính (tách trong src/legacy, ghép theo thứ tự tên tệp).
import('virtual:legacy-app');
