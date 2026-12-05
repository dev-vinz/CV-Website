import { Component, computed, inject, Signal, signal } from '@angular/core';
import {
  email,
  FieldTree,
  form,
  FormField,
  FormRoot,
  required,
  TreeValidationResult,
} from '@angular/forms/signals';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { NgbScrollSpyService } from '@ng-bootstrap/ng-bootstrap';
import { AnimateOnScroll } from 'primeng/animateonscroll';
import { firstValueFrom } from 'rxjs';

import { ContactForm } from '../../models/contact-form.model';
import { DiscordMessage } from '../../models/discord-message.model';
import { CoreService } from '../../services/core.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  providers: [provideTranslocoScope({ scope: 'contact', alias: 'c' })],
  imports: [AnimateOnScroll, FormField, FormRoot, TranslocoPipe],
})
export class ContactComponent {
  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          CONSTANTS                          *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private readonly EMPTY_FORM: ContactForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  };

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                          PROPERTIES                         *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  public readonly form = form(
    signal<ContactForm>(this.EMPTY_FORM),
    (path) => {
      required(path.firstName);
      required(path.lastName);
      required(path.email);
      email(path.email);
      required(path.message);
    },
    {
      submission: {
        action: () => this._send(),
        onInvalid: () => {
          this.isSent.set(false);
          this._scrollSpy.scrollTo('contact');
        },
      },
    },
  );

  public readonly isSent = signal<boolean>(false);

  public readonly isError = computed<boolean>(
    () => this.form().getError('server') !== undefined,
  );

  public readonly emailInvalid = this._hasError(this.form.email, 'email');
  public readonly emailRequired = this._hasError(this.form.email, 'required');
  public readonly firstNameRequired = this._hasError(
    this.form.firstName,
    'required',
  );
  public readonly lastNameRequired = this._hasError(
    this.form.lastName,
    'required',
  );
  public readonly messageRequired = this._hasError(
    this.form.message,
    'required',
  );

  private readonly _coreService = inject(CoreService);
  private readonly _scrollSpy = inject(NgbScrollSpyService, { skipSelf: true });

  /* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * *\
  |*                           PRIVATE                           *|
  \* * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */

  private _hasError(field: FieldTree<string>, kind: string): Signal<boolean> {
    return computed<boolean>(
      () => field().touched() && field().getError(kind) !== undefined,
    );
  }

  private async _send(): Promise<TreeValidationResult> {
    this.isSent.set(false);

    // Get the different values from the form
    const { firstName, lastName, email, phone, message } = this.form().value();

    // Create the message to send
    const msg: DiscordMessage = {
      username: `${firstName} ${lastName}`,
      embeds: [
        {
          title: 'Nouveau message !',
          description: message,
          color: 0x1de5ff,
          timestamp: new Date().toISOString(),
          fields: [
            { name: 'Email', value: email, inline: true },
            // Add the phone number if it is provided
            ...(phone ? [{ name: 'Phone', value: phone, inline: true }] : []),
          ],
        },
      ],
    };

    // Send the message to the discord webhook
    try {
      await firstValueFrom(this._coreService.logToDiscordWebhook(msg));
      this.isSent.set(true);
      this.form().reset(this.EMPTY_FORM);
      return undefined;
    } catch {
      return { kind: 'server' };
    } finally {
      // Scroll to the contact section
      this._scrollSpy.scrollTo('contact');
    }
  }
}
