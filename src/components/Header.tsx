import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import mapPointerIcon from '../assets/social/map-pointer.svg';

const mainMenu = [
  { label: 'Новости', href: '/news' },
  { label: 'Репортажи', href: '#report' },
  { label: 'Спецпроекты', href: '#special' },
  { label: 'Блоги', href: '#blogs' },
  { label: 'Бизнес', href: '#business' },
];

const cities = ['Омск', 'Новосибирск'];
const CITY_KEY = 'om1_selected_city';

export function Header() {
  const [city, setCity] = useState(() => {
    const saved = localStorage.getItem(CITY_KEY);
    return saved && cities.includes(saved) ? saved : 'Омск';
  });
  const [cityPopupOpen, setCityPopupOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const cityPopupRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    localStorage.setItem(CITY_KEY, city);
  }, [city]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!cityPopupOpen) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      if (cityPopupRef.current && !cityPopupRef.current.contains(event.target as Node)) {
        setCityPopupOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [cityPopupOpen]);

  useEffect(() => {
    if (!mobileSearchOpen) {
      return;
    }

    mobileSearchInputRef.current?.focus();
  }, [mobileSearchOpen]);

  const onSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!searchText.trim()) {
      alert('Введите поисковой запрос');
      return;
    }

    alert(`Поиск по запросу: ${searchText.trim()}`);
  };

  return (
    <header className="px-3 pt-3 md:px-4">
      <div className="mb-3 h-24 rounded-md bg-[#F2C10D] md:h-[150px]" />

      <div className="rounded-md">
        <div
          className="flex items-center justify-between gap-3 rounded-[6px] p-4 md:p-5"
          style={{ background: 'linear-gradient(135deg, #22a84f, #aecb00 100%)' }}
        >
          <div className="flex min-w-0 items-center gap-3 md:gap-6">
            <Link to="/" className="link-hover inline-flex">
              <img
                src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/mxuq2wfx_expires_30_days.png"
                alt="Om1"
                className="h-9 w-auto md:h-11"
              />
            </Link>
            <Link to="/" className="link-hover inline-flex self-end">
              <img
                src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/n77kfiuc_expires_30_days.png"
                alt={city}
                className="hidden h-6 w-auto md:block"
              />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-center min-[992px]:block">
              <p className="text-[18px] leading-none text-white">Погода: -15°</p>
              <p className="mt-1 text-[14px] leading-[14px] text-[rgba(255,255,255,0.7)]">завтра -16°</p>
            </div>

            <div ref={cityPopupRef} className="relative flex-shrink-0">
              <button
                type="button"
                onClick={() => setCityPopupOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[rgba(34,168,79,0.5)] px-4 py-[10px] text-white transition hover:bg-[rgba(34,168,79,0.65)]"
              >
                <img src={mapPointerIcon} alt="Локация" className="h-3 w-3" />
                <span className="hidden text-[20px] font-bold uppercase leading-none text-white min-[480px]:inline">{city}</span>
              </button>

              {cityPopupOpen ? (
                <div className="absolute right-0 top-[calc(100%+8px)] z-50 rounded-[6px] bg-white px-2 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
                  <p className="mb-2 text-center text-[20px] text-[#000]">Выберите регион</p>
                  <div className="flex items-center">
                    {cities.map((item, index) => {
                      const active = city === item;

                      return (
                        <div key={item} className="flex items-center">
                          {index > 0 ? <span className="h-8 w-px bg-[#22A84F]" /> : null}
                          <button
                            type="button"
                            onClick={() => {
                              setCity(item);
                              localStorage.setItem(CITY_KEY, item);
                              setCityPopupOpen(false);
                            }}
                            className={`mx-1 rounded-[6px] px-3 py-2 text-[20px] transition ${
                              active ? 'bg-[#22A84F] text-white hover:bg-[#1B8B41]' : 'text-[#1E7D3C] hover:text-[#14562A]'
                            }`}
                          >
                            {item}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="rounded-[6px] bg-lime">
          <div className="flex h-[49px] items-stretch min-[992px]:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-full w-[49px] items-center justify-center rounded-l-[6px] bg-transparent text-white transition hover:bg-white/10"
              aria-label="Открыть меню"
            >
              <span className="text-[24px] leading-none">☰</span>
            </button>

            <div className="relative ml-auto h-full w-[188px]">
              <form
                onSubmit={onSearch}
                className={`absolute inset-y-0 right-0 overflow-hidden rounded-[6px] bg-white transition-all duration-300 ease-in-out ${
                  mobileSearchOpen ? 'w-full opacity-100' : 'pointer-events-none w-0 opacity-0'
                }`}
              >
                <img
                  src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/quhvfqg2_expires_30_days.png"
                  alt=""
                  className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 opacity-60 grayscale"
                />
                <input
                  ref={mobileSearchInputRef}
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  onBlur={() => setMobileSearchOpen(false)}
                  placeholder="Поиск по сайту"
                  className="h-full w-full pl-10 pr-3 text-sm text-[#000] outline-none"
                />
              </form>
              <button
                type="button"
                onClick={() => setMobileSearchOpen(true)}
                className={`absolute inset-y-0 right-0 inline-flex h-full w-[49px] items-center justify-center rounded-[6px] bg-white transition-all duration-300 ease-in-out hover:bg-[#F2F2F2] ${
                  mobileSearchOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
                aria-label="Открыть поиск"
              >
                <img
                  src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/quhvfqg2_expires_30_days.png"
                  alt="Поиск"
                  className="h-[18px] w-[18px] opacity-60 grayscale"
                />
              </button>
            </div>
          </div>

          <div className="hidden h-[49px] min-[992px]:flex min-[992px]:items-stretch">
            <nav className="flex items-center gap-x-5 gap-y-2 px-5">
              {mainMenu.map((item) => (
                item.href.startsWith('/') ? (
                  <Link key={item.label} to={item.href} className="text-base text-white no-underline transition-colors hover:text-[#D8E0D7] md:text-lg">
                    {item.label}
                  </Link>
                ) : (
                  <a key={item.label} href={item.href} className="text-base text-white no-underline transition-colors hover:text-[#D8E0D7] md:text-lg">
                    {item.label}
                  </a>
                )
              ))}
            </nav>

            <form onSubmit={onSearch} className="relative ml-auto h-full w-[188px] overflow-hidden rounded-[5px] bg-white">
              <img
                src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/quhvfqg2_expires_30_days.png"
                alt=""
                className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 opacity-60 grayscale"
              />
              <input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Поиск по сайту"
                className="h-full w-full pl-10 pr-3 text-[#000] outline-none"
              />
            </form>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 min-[992px]:hidden transition-opacity duration-300 ${menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div
          className={`relative h-full w-screen bg-lime p-5 text-white transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="inline-flex items-center">
              <img
                src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/GYp4rKoNcp/mxuq2wfx_expires_30_days.png"
                alt="Om1"
                className="h-10 w-auto"
              />
            </div>
            <button type="button" className="text-3xl text-white" onClick={() => setMenuOpen(false)}>
              ×
            </button>
          </div>
          <nav className="flex flex-col gap-4">
            {mainMenu.map((item) => (
              item.href.startsWith('/') ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-xl text-white no-underline transition-colors hover:text-[#D8E0D7]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xl text-white no-underline transition-colors hover:text-[#D8E0D7]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              )
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
