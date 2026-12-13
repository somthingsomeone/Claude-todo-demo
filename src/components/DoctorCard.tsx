import Link from "next/link";
import { type Doctor, displayName, doctorPath } from "@/lib/doctors";
import { ContactButtons } from "./ContactButtons";
import { DoctorPhoto } from "./DoctorPhoto";
import { FavoriteButton } from "./FavoriteButton";

/** A doctor as a small letterhead: photo and name, the double rule, where they work, then the two ways to reach the clinic. */
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const district = doctor.district.replace(/،?\s*الرياض$/, "");
  return (
    <article className="doc">
      <div className="doc__head">
        <DoctorPhoto doctor={doctor} decorative />
        <div>
          <h3 className="doc__name">
            <Link href={doctorPath(doctor)} className="stretched">
              {displayName(doctor)}
            </Link>
          </h3>
          <p className="doc__role">{doctor.role}</p>
        </div>
      </div>
      <span className="doc__fav">
        <FavoriteButton slug={doctor.slug} name={displayName(doctor)} />
      </span>
      <div className="rule" aria-hidden="true" />
      <p className="doc__place">
        {doctor.hospital}، {district}
      </p>
      <p className="doc__meta">
        {doctor.yearsExperience !== null && <span>{doctor.yearsExperience} سنة خبرة</span>}
        {doctor.demo && <span className="label label--demo">ملف تجريبي</span>}
      </p>
      <div className="doc__acts">
        <ContactButtons doctor={doctor} />
      </div>
    </article>
  );
}
