import React from "react";

interface Asset {
  id: number;
  name: string;
  symbol: string;
  value: number;
  change: number;
}

interface AssetEditorProps {
  asset: Asset;
  onUpdate: (asset: Asset) => void;
}

interface AssetEditorState {
  name: string;
  symbol: string;
  value: string;
  change: string;
}

class AssetEditor extends React.Component<
  AssetEditorProps,
  AssetEditorState
> {
  state: AssetEditorState = {
    name: this.props.asset.name,
    symbol: this.props.asset.symbol,
    value: this.props.asset.value.toString(),
    change: this.props.asset.change.toString(),
  };

  componentDidUpdate(prevProps: AssetEditorProps) {
    if (prevProps.asset.id !== this.props.asset.id) {
      this.setState({
        name: this.props.asset.name,
        symbol: this.props.asset.symbol,
        value: this.props.asset.value.toString(),
        change: this.props.asset.change.toString(),
      });
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
    } as Pick<AssetEditorState, keyof AssetEditorState>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    this.props.onUpdate({
      id: this.props.asset.id,
      name: this.state.name,
      symbol: this.state.symbol,
      value: Number(this.state.value),
      change: Number(this.state.change),
    });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Edit Asset</h3>

        <input name="name" value={this.state.name} onChange={this.handleChange} />
        <input name="symbol" value={this.state.symbol} onChange={this.handleChange} />
        <input name="value" type="number" value={this.state.value} onChange={this.handleChange} />
        <input name="change" type="number" value={this.state.change} onChange={this.handleChange} />

        <button type="submit">Update</button>
      </form>
    );
  }
}

export default AssetEditor;
