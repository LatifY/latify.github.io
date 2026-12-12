import { socialLinks } from '../data/socialLinks';
import { getUrlIcon } from '../data/brandIcons';
import { BrandIconImage } from '../components/BrandIconImage';
import { LeetCode } from './LeetCode';

export const Hero = () => {
  return (
    <section className="pt-14 pb-6 sm:pt-20">
      <div className="content-wrapper">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-3">
          Latif Yılmaz
        </h1>

        <p className="text-lg text-gray-700 dark:text-gray-400 mb-5 max-w-xl">
          Game developer and Computer Engineering student at Gebze Technical University.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <BrandIconImage icon={getUrlIcon(link.url)} />
              {link.platform}
            </a>
          ))}
        </div>

        <LeetCode />
      </div>
    </section>
  );
};
