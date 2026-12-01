import { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, errorInfo) {
        console.log("Error Boundry caught an error:", error, errorInfo);
    }

    render() {
        if(this.state.hasError) {
            return(
                <div style={{
                    textAlign: "center", padding: "60px 20px"
                }}>
                    <h2>Somthing went wrong!</h2>
                    <p>An unexpected error occurred. Please try again.</p>

                    <button onClick={() => window.location.reload()}>Reload Application</button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;