import LoadingWorkspace from "@/components/pharma/loading";
import css from "@/components/pharma/pharma.module.css";

export default function Loading() {
  return (
    <div className={css.pharma}>
      <div className={css.wrap}>
        <LoadingWorkspace />
      </div>
    </div>
  );
}
