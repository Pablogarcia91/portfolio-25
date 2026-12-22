import path from 'node:path';
import { Document, Font, Image, Link, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer';
import { contact, education, experience, languages, now } from '@/lib/content';

// /cv.pdf: the CV in the look of the site.
// Same data, real text (so recruiting software can read it) and white paper to print on.
export const dynamic = 'force-static';

const SITE = 'pgarciadesign.org';
const asset = (name: string) => path.join(process.cwd(), 'app/cv.pdf/assets', name);

Font.registerHyphenationCallback((word) => [word]);
Font.register({
  family: 'Poster',
  fonts: [{ src: asset('poster-400.ttf'), fontWeight: 400 }, { src: asset('poster-800.ttf'), fontWeight: 800 }],
});
Font.register({
  family: 'Schibsted',
  fonts: [{ src: asset('text-400.ttf'), fontWeight: 400 }, { src: asset('text-600.ttf'), fontWeight: 600 }],
});

const INK = '#1c1c1c';
const MUTED = '#5c5c56';
const PAPER = '#f6f5ef';
const LIME = '#cdeb77';
const SIDE = 44;

const s = StyleSheet.create({
  page: { paddingTop: 44, paddingBottom: 52, fontFamily: 'Schibsted', fontSize: 9.3, lineHeight: 1.45, color: INK },
  strip: { position: 'absolute', top: 0, left: 0, width: 595.28, height: 14 },
  // Pulled up over the page padding and the strip, so the heat reaches the paper's edge
  hero: { marginTop: -44, height: 196, paddingHorizontal: SIDE, paddingTop: 34, backgroundColor: INK, color: PAPER },
  heat: { position: 'absolute', top: 0, left: 0, width: 595.28, height: 196, objectFit: 'cover' },
  name: { fontFamily: 'Poster', fontWeight: 800, fontSize: 58, lineHeight: 1, letterSpacing: -0.8 },
  role: { marginTop: 4, fontFamily: 'Poster', fontWeight: 400, fontSize: 25, lineHeight: 1.1, letterSpacing: -0.3, color: LIME },
  contacts: { marginTop: 18, flexDirection: 'row', flexWrap: 'wrap', width: 330, fontSize: 9 },
  contact: { width: 165, marginBottom: 3, color: PAPER, textDecoration: 'none' },
  section: { flexDirection: 'row', marginTop: 20, paddingHorizontal: SIDE },
  label: { width: 112, fontFamily: 'Poster', fontWeight: 800, fontSize: 17, lineHeight: 1, letterSpacing: -0.2 },
  body: { flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  strong: { fontWeight: 600, fontSize: 10.5, lineHeight: 1.3 },
  meta: { color: MUTED, fontSize: 9 },
  text: { marginTop: 3 },
  lead: { fontSize: 11.5, lineHeight: 1.45 },
  footer: {
    position: 'absolute', top: 808, left: SIDE, right: SIDE,
    flexDirection: 'row', justifyContent: 'space-between', fontSize: 8, color: MUTED,
  },
});

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.label}>{label}</Text>
      <View style={s.body}>{children}</View>
    </View>
  );
}

function Cv() {
  const contacts = [
    { label: contact.email, href: `mailto:${contact.email}` },
    { label: SITE, href: `https://${SITE}` },
    { label: `linkedin.com/in/${contact.linkedin.handle}`, href: contact.linkedin.url },
    { label: `github.com/${contact.github.handle}`, href: contact.github.url },
  ];

  return (
    <Document title="Pablo García CV" author="Pablo García" subject={`${now.role} CV`} language="en">
      <Page size="A4" style={s.page}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- a PDF image, purely decorative */}
        <Image src={asset('strip.jpg')} style={s.strip} fixed />
        <View style={s.footer} fixed>
          <Text>Pablo García, {SITE}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>

        <View style={s.hero}>
          {/* eslint-disable-next-line jsx-a11y/alt-text -- a PDF image, purely decorative */}
          <Image src={asset('heat.jpg')} style={s.heat} />
          <Text style={s.name}>Pablo García</Text>
          <Text style={s.role}>{now.role}, {now.city}</Text>
          <View style={s.contacts}>
            {contacts.map((c) => <Link key={c.href} src={c.href} style={s.contact}>{c.label}</Link>)}
          </View>
        </View>

        <Section label="Profile">
          <Text style={s.lead}>
            I find the gap between how systems work and how people actually think, then close it. Experience with
            startups and established companies across fintech, energy and marketplaces, in small and large teams.
          </Text>
        </Section>

        <Section label="Experience">
          {experience.map((job, i) => (
            <View key={job.role + job.company} style={{ marginBottom: i === experience.length - 1 ? 0 : 11 }} wrap={false}>
              <View style={s.row}>
                <Text style={s.strong}>{job.company}</Text>
                <Text style={s.meta}>{job.period}</Text>
              </View>
              <Text style={s.meta}>{job.role}{job.location ? `, ${job.location}` : ''}</Text>
              <Text style={s.text}>{job.description}</Text>
            </View>
          ))}
        </Section>

        <Section label="Education">
          {education.map((edu) => (
            <View key={edu.title} style={{ marginBottom: 8 }} wrap={false}>
              <View style={s.row}>
                <Text style={[s.strong, { flex: 1, paddingRight: 16 }]}>{edu.title}</Text>
                <Text style={s.meta}>{edu.year}</Text>
              </View>
              <Text style={s.meta}>{edu.place}</Text>
            </View>
          ))}
        </Section>

        <Section label="Languages">
          {languages.map((lang) => (
            <View key={lang.name} style={{ flexDirection: 'row', marginBottom: 2 }}>
              <Text style={[s.strong, { width: 110 }]}>{lang.name}</Text>
              <Text>{lang.level}</Text>
            </View>
          ))}
        </Section>
      </Page>
    </Document>
  );
}

export async function GET() {
  const pdf = await renderToBuffer(<Cv />);
  return new Response(new Uint8Array(pdf), {
    headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="Pablo_Garcia_CV.pdf"' },
  });
}
