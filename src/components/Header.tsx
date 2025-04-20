import { signal } from '@preact/signals';
import { Menu } from 'react-feather';
import {
  EAchievement,
  achievements,
  unlockAchievement,
  amount,
} from '@/signals/achievements';
import { openAchsMenu } from '@/signals/achievementsMenu';
import { isSecretPageEnabled } from '@/signals/secret';
import '@/styles/Header.scss';

const openMenu = signal<boolean>(false);

function Header() {
  const handleMobileMenuClick = () => {
    openMenu.value = !openMenu.value;
  };

  return (
    <header className='fixed top-0 left-0 right-0 z-10 bg-white bg-opacity-5 backdrop-blur-md px-2 shadow-xl'>
      <nav className='container mx-auto px-4 py-4 flex justify-between items-center'>
        <div
          id='nickname'
          className='flex cursor-pointer'
          onClick={() => unlockAchievement(EAchievement.THATS_ME)}
        >
          <img className='mr-2' src='/img/logo.svg' alt='Logo' />
          <div className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600'>
            LoXewyX
          </div>
        </div>

        {/* Toggle Button */}
        <div
          className='md:hidden cursor-pointer'
          onClick={handleMobileMenuClick}
        >
          <Menu />
        </div>

        {/* Desktop menu */}
        <div className='hidden md:flex md:flex-row space-x-4'>
          {['Home', 'Skills', 'Projects', 'Certifications'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className='hover:text-purple-400 transition-colors'
            >
              {item}
            </a>
          ))}
          {amount.value === achievements.value.length ? (
            <a
              href='/secret'
              className='text-purple-400 transition-colors'
              style={{
                animation: 'hueRotate 5s infinite linear',
              }}
              onClick={() => (isSecretPageEnabled.value = true)}
            >
              ???
            </a>
          ) : (
            <></>
          )}
        </div>

        {/* Mobile full-screen menu */}
        <div
          className={`fixed inset-0 z-20 bg-black bg-opacity-90 flex flex-col items-center justify-center space-y-8 text-white text-2xl h-screen transition-all duration-300 ease-in-out transform ${
            openMenu.value ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={handleMobileMenuClick}
        >
          {['Home', 'Skills', 'Projects', 'Certifications'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className='hover:text-purple-400 transition-colors'
            >
              {item}
            </a>
          ))}
          <div
            className='hover:text-purple-400 transition-colors'
            onClick={() => (openAchsMenu.value = !openAchsMenu.value)}
          >
            Achievements
          </div>
          {amount.value === achievements.value.length ? (
            <a
              href='/secret'
              className='text-purple-400 transition-colors'
              style={{
                animation: 'hueRotate 5s infinite linear',
              }}
              onClick={() => (isSecretPageEnabled.value = true)}
            >
              ???
            </a>
          ) : (
            <></>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
