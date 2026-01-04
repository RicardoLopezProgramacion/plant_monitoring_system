import Device from "../components/Device";

const Project = () => {
  return (
    <>
      <title>Home</title>
      <div className="d-flex flex-column gap-4">
        <h1 className="fw-bold text-primary text-center">◼ Proyecto</h1>
        <div className="row">
          <div className="col-12 col-md-3">
            <Device />
          </div>
        </div>
      </div>
    </>
  );
};
export default Project;
