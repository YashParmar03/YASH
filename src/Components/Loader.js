import React from "react";
import { Spinner, Container, Row, Col } from "react-bootstrap";
import { Circles } from "react-loader-spinner";

const Loader = ({ loading }) => {
    if (!loading) return null;

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                backgroundColor: "rgba(255,255,255,0.8)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 9999,
            }}
        >
            <Container>
                <Row className="justify-content-center">
                    <Col className="text-center">

                        <div className="mt-3">
                            <Circles
                                height="80"
                                width="80"
                                color="#006aff"
                                ariaLabel="circles-loading"
                                visible={true}
                                wrapperStyle={{ display: "inline-block" }}
                            />
                        </div>

                        <p className="mt-3" style={{ fontSize: "1.2rem", fontWeight: 500 }}>
                            Loading, please wait...
                        </p>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Loader;