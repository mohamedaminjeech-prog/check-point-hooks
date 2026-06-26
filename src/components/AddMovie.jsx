import React, { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

const AddMovie = ({ add }) => {
  const [show, setShow] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rate, setRate] = useState(0);
  const [trailer, setTrailer] = useState("");
  const [poster, setPoster] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleAddMovie = () => {
    {
      !title
        ? alert("Please fill in the title field")
        : !description
          ? alert("Please fill in the description field")
          : !rate && rate !== 0
            ? alert("Please fill in the rate field")
            : !trailer
              ? alert("Please fill in the trailer field")
              : !poster
                ? alert("Please fill in the poster field")
                : handleClose();
    }

    const newMovie = {
      id: Math.random(),
      title,
      description,
      rate,
      trailer,
      poster,
    };
    add(newMovie);
    setTitle("");
    setDescription("");
    setRate(0);
    setTrailer("");
    setPoster("");
  };
  return (
    <>
      <Button
        style={{
          marginTop: "1rem",
          marginLeft: "5rem",
          padding: "12px 24px",
          fontSize: "16px",
          fontWeight: "700",
          backgroundImage:
            "linear-gradient(135deg, #2563eb 0%, #4f46e5 52%, #7c3aed 100%)",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          boxShadow: "0 12px 24px rgba(37, 99, 235, 0.28)",
        }}
        variant="primary"
        onClick={handleShow}
      >
        Add Movie
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        dialogClassName="add-movie-modal"
        contentClassName="add-movie-modal__content"
        backdropClassName="add-movie-modal__backdrop"
      >
        <Modal.Header closeButton className="add-movie-modal__header">
          <Modal.Title className="add-movie-modal__title">
            Add New Movie
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="add-movie-modal__body">
          <Form>
            <Form.Group className="mb-3" controlId="movieTitle">
              <Form.Label className="add-movie-modal__label">Title</Form.Label>
              <Form.Control
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="Enter movie title"
                autoFocus
                className="add-movie-modal__control"
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="movieDescription">
              <Form.Label className="add-movie-modal__label">
                Description
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                className="add-movie-modal__control add-movie-modal__textarea"
                placeholder="Enter movie description"
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="movieRate">
              <Form.Label className="add-movie-modal__label">Rate</Form.Label>

              <Form.Control
                type="number"
                min="0"
                max="5"
                step="0.1"
                placeholder="Enter movie rate"
                className="add-movie-modal__control"
                onChange={(e) => setRate(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="movieTrailer">
              <Form.Label className="add-movie-modal__label">
                Trailer
              </Form.Label>
              <Form.Control
                type="url"
                placeholder="Enter trailer URL"
                className="add-movie-modal__control"
                onChange={(e) => setTrailer(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="moviePoster">
              <Form.Label className="add-movie-modal__label">Poster</Form.Label>
              <Form.Control
                type="url"
                placeholder="Enter poster URL"
                className="add-movie-modal__control"
                onChange={(e) => setPoster(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="add-movie-modal__footer">
          <Button
            variant="primary"
            onClick={handleAddMovie}
            className="add-movie-modal__primary"
          >
            Save Movie
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddMovie;
