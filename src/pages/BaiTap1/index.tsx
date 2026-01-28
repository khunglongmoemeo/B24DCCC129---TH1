import { useState } from 'react';
import { Card, Typography, Button, message } from 'antd';
import GuessInput from './components/GuessInput';

const { Title, Text } = Typography;

const BaiTap1 = () => {
	// State lưu số bí mật (random từ 1 đến 100)
	const [secretNumber, setSecretNumber] = useState<number>(
		Math.floor(Math.random() * 100) + 1
	);

	// State lưu kết quả hiển thị cho người chơi
	const [result, setResult] = useState<string>('Hãy nhập số để đoán');

	/**
	 * Hàm xử lý khi người chơi đoán số
	 * @param value - số người chơi nhập
	 */
	const handleGuess = (value: number) => {
		// Nếu chưa nhập số thì cảnh báo
		if (!value) {
			message.warning('Vui lòng nhập số!');
			return;
		}

		// So sánh số người chơi nhập với số bí mật
		if (value > secretNumber) {
			setResult('📉 Số bạn đoán LỚN HƠN');
		} else if (value < secretNumber) {
			setResult('📈 Số bạn đoán NHỎ HƠN');
		} else {
			setResult('🎉 CHÍNH XÁC! Bạn đoán đúng rồi');
		}
	};

	/**
	 * Hàm reset game:
	 * - Tạo số bí mật mới
	 * - Reset nội dung kết quả
	 */
	const resetGame = () => {
		setSecretNumber(Math.floor(Math.random() * 100) + 1);
		setResult('Hãy nhập số để đoán');
	};

	return (
		<Card>
			{/* Tiêu đề game */}
			<Title level={2}>🎮 Game đoán số</Title>

			{/* Mô tả luật chơi */}
			<Text>Máy đã chọn 1 số từ 1 đến 100</Text>

			<br />
			<br />

			{/* Component nhập số đoán */}
			<GuessInput onGuess={handleGuess} />

			<br />
			<br />

			{/* Hiển thị kết quả đoán */}
			<Text strong>{result}</Text>

			<br />
			<br />

			{/* Nút chơi lại */}
			<Button onClick={resetGame}>🔄 Chơi lại</Button>
		</Card>
	);
};

export default BaiTap1;
