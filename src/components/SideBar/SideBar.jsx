import avatar from '../../assets/images/avatar.png';
import './SideBar.css';

export default function SideBar() {
  return (
    <aside className="sidebar">
      <img className="sidebar__avatar" src={avatar} alt="User avatar" />
      <p className="sidebar__name">Terrence Tegegne</p>
    </aside>
  );
}
