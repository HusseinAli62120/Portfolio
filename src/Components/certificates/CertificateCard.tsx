import type { Certificate } from "../../types/Certificates";
import styles from "../../App.module.css";
import { Badge } from "../ui/badge";
import useTheme from "../../hooks/useTheme";
import { Lens } from "../ui/lens";

export default function CertificateCard({
  certificate,
}: {
  certificate: Certificate;
}) {
  // Hooks
  const { theme } = useTheme();
  return (
    <div className=" h-full flex flex-col justify-start space-y-4 border rounded-lg shrink-0 ">
      {/* Image */}
      <Lens
        zoomFactor={2}
        lensSize={200}
        isStatic={false}
        ariaLabel="Zoom Area"
      >
        <img
          className=" h-full sm:h-48 w-full rounded-lg object-cover"
          src={certificate?.imgURL}
          alt={certificate?.title}
        />
      </Lens>
      {/* Info */}
      <div className="flex flex-col pb-4 px-2 sm:px-3">
        {/* Title */}
        <h6 className={styles.sectionHeading}>{certificate.title}</h6>
        {/* Company and duration */}
        <p className="text-xs text-muted-foreground">
          {certificate.company} • {certificate.duration}
        </p>
        {/* Description */}
        <p className="text-sm mt-2 text-muted-foreground">
          {certificate.description}
        </p>
        {/* Tags */}
        <div className=" flex flex-wrap mt-4 items-center gap-1">
          {certificate.tags.map((value, index) => {
            return (
              <Badge
                variant={theme === "light" ? "outline" : "secondary"}
                className="px-2 w-fit h-6 rounded-sm"
                key={index}
              >
                {value}
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
}
