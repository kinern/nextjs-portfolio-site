import Link from 'next/link';
import Image from 'next/image';
import { HiOutlineArrowLongRight } from 'react-icons/hi2';

interface CaseStudyCardProps {
  title: string;
  description: string;
  slug: string;
}

export default function CaseStudyCard({
  title,
  description,
  slug
}: CaseStudyCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group block rounded-2xl border border-stone-200/80 bg-[#F6F5F0]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-800/40 hover:shadow-xl hover:shadow-stone-900/5"
    >
      <article className="flex h-full flex-col justify-between">
        <div>

          <h3 className="mt-3 font-serif text-2xl font-semibold text-stone-900 transition-colors group-hover:text-blue-900">
            {title}
          </h3>

          <p className="mt-2 leading-relaxed text-stone-600">
            {description}
          </p>

        </div>

        <div className="mt-6 inline-flex items-center gap-2 font-medium text-stone-900 group-hover:text-blue-900">
          <span>Learn more</span>
          <HiOutlineArrowLongRight
            size={24}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover:translate-x-2"
          />
        </div>
      </article>
    </Link>
  );
}
