import React from "react";

interface TimerPanelProps {
    label: string;
};

interface TimerPanelState {
    count: number;
}

export default class TimerPanel extends React.Component<
TimerPanelProps, TimerPanelState>{
    private interValId?: number;
    constructor(props: TimerPanelProps){
        super(props);
        this.state = { count: 0};
    }
    componentDidMount(): void {
        this.interValId = window.setInterval(() =>{
            this.setState((prev) => ({count: prev.count + 1}));
        }, 1000);
    }
    componentWillUnmount(): void {
        if (this.interValId){
            clearInterval(this.interValId);
        }
    }
    render(){
        return(
            <div style={{ padding: 12, border: "1px solid #ccc", margin: 8 }}>
                <h3>{this.props.label}</h3>
                <p>Seconds passed: {this.state.count}</p>
            </div>
        );
    }
}