import Button from "@/components/partials/Button";
import Container from "@/components/partials/Container";
import React from "react";

const page = () => {
  return (
    <Container>
      <h1 className="text-2xl font-bold mb-10">Emended</h1>

      <div className="flex gap-4">
        <Button variant="success">Success</Button>
        <Button variant="error">Failed</Button>
      </div>
    </Container>
  );
};

export default page;
