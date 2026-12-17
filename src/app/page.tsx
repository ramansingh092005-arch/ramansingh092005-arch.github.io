import { Hero } from '@/components/home/Hero';
import { Approach } from '@/components/home/Approach';
import { Work } from '@/components/home/Work';
import { Systems } from '@/components/home/Systems';
import { GithubProof } from '@/components/home/GithubProof';
import { Research } from '@/components/home/Research';
import { Record } from '@/components/home/Record';
import { Contact } from '@/components/home/Contact';
import { ThemeReset } from '@/components/site/ThemeReset';

export default function Home() {
  return (
    <>
      <ThemeReset theme="default" />
      <Hero />
      <Approach />
      <Work />
      <Systems />
      <GithubProof />
      <Research />
      <Record />
      <Contact />
    </>
  );
}
