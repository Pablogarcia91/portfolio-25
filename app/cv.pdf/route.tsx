import { Document, Font, Link, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer';
import { contact, education, experience, languages, now } from '@/lib/content';

// /cv.pdf: a plain black-and-white CV built from the same data as the site, so it
// never drifts from About. Rendered once at build time and served as a static file.
export const dynamic = 'force-static';

const SITE = 'pgarciadesign.org';

// Whole words only: no automatic hyphenation in the descriptions
Font.registerHyphenationCallback((word) => [word]);

const INK = '#000000';
const MUTED = '#555555';

const s = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 56,
    paddingHorizontal: 52,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    lineHeight: 1.45,
    color: INK,
  },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 22, lineHeight: 1.1 },
  title: { marginTop: 6, fontSize: 11 },
  contacts: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', fontSize: 9 },
  contactLink: { color: INK, textDecoration: 'none' },
  sep: { marginHorizontal: 6, color: MUTED },
  section: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 12,
    borderTopWidth: 0.5,
    borderTopColor: INK,
  },
  label: { width: 96, fontFamily: 'Helvetica-Bold', fontSize: 10 },
  body: { flex: 1 },
  item: { marginBottom: 12 },
  itemLast: { marginBottom: 0 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  strong: { fontFamily: 'Helvetica-Bold', fontSize: 10 },
  meta: { color: MUTED, fontSize: 9 },
  text: { marginTop: 3, color: '#222222' },
  footer: {
    // react-pdf misplaces `bottom` on fixed elements, so pin from the top of the A4 page
    position: 'absolute',
    top: 806,
    left: 52,
    right: 52,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 8,
    color: MUTED,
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
    { label: `linkedin.com/in/${contact.linkedin.handle}`, href: contact.linkedin.url },
    { label: `github.com/${contact.github.handle}`, href: contact.github.url },
    { label: SITE, href: `https://${SITE}` },
  ];

  return (
    <Document title="Pablo García CV" author="Pablo García" subject={`${now.role} CV`} language="en">
      <Page size="A4" style={s.page}>
        <View style={s.footer} fixed>
          <Text>Pablo García · {SITE}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
        <Text style={s.name}>Pablo García</Text>
        <Text style={s.title}>
          {now.role} · {now.city}, Spain
        </Text>
        <View style={s.contacts}>
          {contacts.map((c, i) => (
            <View key={c.href} style={{ flexDirection: 'row' }}>
              {i > 0 ? <Text style={s.sep}>·</Text> : null}
              <Link src={c.href} style={s.contactLink}>
                {c.label}
              </Link>
            </View>
          ))}
        </View>

        <Section label="Profile">
          <Text>
            I find the gap between how systems work and how people actually think, then close it. Experience with
            startups and established companies across fintech, energy and marketplaces, in small and large teams.
          </Text>
        </Section>

        <Section label="Experience">
          {experience.map((job, i) => (
            <View key={job.role + job.company} style={i === experience.length - 1 ? s.itemLast : s.item} wrap={false}>
              <View style={s.row}>
                <Text style={s.strong}>{job.role}</Text>
                <Text style={s.meta}>{job.period}</Text>
              </View>
              <Text style={s.meta}>
                {job.company}
                {job.location ? ` · ${job.location}` : ''}
              </Text>
              <Text style={s.text}>{job.description}</Text>
            </View>
          ))}
        </Section>

        <Section label="Education">
          {education.map((edu, i) => (
            <View key={edu.title} style={i === education.length - 1 ? s.itemLast : { marginBottom: 8 }} wrap={false}>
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
            <View key={lang.name} style={[s.row, { justifyContent: 'flex-start', marginBottom: 2 }]}>
              <Text style={[s.strong, { width: 120 }]}>{lang.name}</Text>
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
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="Pablo_Garcia_CV.pdf"',
    },
  });
}
