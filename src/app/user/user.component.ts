import {
  Component,
  computed,
  EventEmitter,
  Input,
  input,
  Output,
  output,
} from '@angular/core';
import { User } from './user.model';

// import { DUMMY_USERS } from '../dummy-users';

// const user = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  //signal Method
  // selectedUser = signal(DUMMY_USERS[user]);

  // imagePath = computed(() => this.selectedUser().avatar);

  @Input({ required: true }) user!: User;
  @Output() select = new EventEmitter();
  @Input({ required: true }) selected!: boolean;

  // select = output<string>();

  //Using Signals
  // avatar = input.required<string>();
  // name = input.required<string>();

  // imagePath = computed(() => {
  //   return this.avatar();
  // });
  get imagePath() {
    return this.user.avatar;
  }

  onSelectedUser() {
    // const user = Math.floor(Math.random() * DUMMY_USERS.length);
    // this.selectedUser.set(DUMMY_USERS[user]);
    this.select.emit(this.user.id);
  }
}
