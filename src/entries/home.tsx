import { MOVED_SECTIONS } from '../config/navigation';
import { HomePage } from '../pages/HomePage';
import { renderPage } from '../renderPage';

// Links shared while the site was a single page still reach the right place.
const movedTo = MOVED_SECTIONS[window.location.hash];
if (movedTo) {
  window.location.replace(movedTo);
} else {
  renderPage(HomePage);
}
